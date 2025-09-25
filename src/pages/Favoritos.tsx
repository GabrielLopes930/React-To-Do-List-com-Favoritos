import { useFavorites } from "../context/FavoritesContext";
import Card from "../components/Card";

export default function Favoritos() {
  const { tarefas, toggleFavorite, toggleDone } = useFavorites();
  const favoritas = tarefas.filter((t) => t.isFavorite);

  return (
    <div>
      <h2>Favoritos</h2>
      <div style={{ display: "flex", flexWrap: "wrap" }}>
        {favoritas.map((tarefa) => (
          <Card
            key={tarefa.id}
            item={tarefa}
            onToggleFavorite={toggleFavorite}
            onToggleDone={toggleDone}
          />
        ))}
      </div>
    </div>
  );
}
