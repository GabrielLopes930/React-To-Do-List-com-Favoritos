import { useState } from "react";
import { useFavorites } from "../context/FavoritesContext";
import Card from "../components/Card";

export default function Tarefas() {
  const { tarefas, toggleFavorite, toggleDone } = useFavorites();
  const [notificacao, setNotificacao] = useState<string | null>(null);

  function handleToggleFavorite(id: number) {
    const tarefa = tarefas.find((t) => t.id === id);
    if (tarefa) {
      toggleFavorite(id);
      setNotificacao(
        tarefa.isFavorite
          ? `Tarefa ${tarefa.text} removida dos Favoritos`
          : `Tarefa ${tarefa.text} adicionada aos Favoritos`
      );
      setTimeout(() => setNotificacao(null), 2500);
    }
  }

  return (
    <div>
      <h2>Tarefas</h2>
      {notificacao && (
        <div
          style={{
            background: "#222",
            color: "#fff",
            padding: "10px",
            borderRadius: "5px",
            marginBottom: "1rem",
            textAlign: "center",
          }}
        >
          {notificacao}
        </div>
      )}
      <div style={{ display: "flex", flexWrap: "wrap" }}>
        {tarefas.map((tarefa) => (
          <Card
            key={tarefa.id}
            item={tarefa}
            onToggleFavorite={handleToggleFavorite}
            onToggleDone={toggleDone}
          />
        ))}
      </div>
    </div>
  );
}
