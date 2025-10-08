import { useState } from "react";
import { useFavorites } from "../context/FavoritesContext";
import Card from "../components/Card";

export default function Home() {
  const { tarefas, toggleFavorite, toggleDone, addTarefa } = useFavorites();
  const [novaTarefa, setNovaTarefa] = useState("");
  const [notificacao, setNotificacao] = useState<string | null>(null);

  function handleAddTarefa() {
    if (novaTarefa.trim() === "") return;
    addTarefa(novaTarefa);
    setNovaTarefa("");
  }

  function handleToggleFavorite(id: number) {
    const tarefa = tarefas.find((t) => t.id === id);
    if (tarefa) {
      toggleFavorite(id);
      setNotificacao(
        tarefa.isFavorite
          ? `Tarefa "${tarefa.text}" removida dos favoritos.`
          : `Tarefa "${tarefa.text}" adicionada aos favoritos!`
      );
      setTimeout(() => setNotificacao(null), 3000);
    }
  }

  return (
    <div style={{ textAlign: "center" }}>
      <h2>Tarefas</h2>
      {notificacao && (
        <div
          style={{
            background: "#222",
            color: "#fff",
            padding: "10px",
            borderRadius: "5px",
            margin: "1rem auto",
            width: "fit-content",
          }}
        >
          {notificacao}
        </div>
      )}

      <div style={{ marginBottom: "1rem" }}>
        <input
          type="text"
          value={novaTarefa}
          onChange={(e) => setNovaTarefa(e.target.value)}
          placeholder="Digite uma nova tarefa"
        />
        <button onClick={handleAddTarefa} style={{ marginLeft: 8 }}>
          Adicionar
        </button>
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center" }}>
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
