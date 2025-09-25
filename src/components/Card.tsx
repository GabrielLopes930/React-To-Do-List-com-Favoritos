import type { DataItem } from "../types/Tarefa";

type Props = {
  item: DataItem;
  onToggleFavorite: (id: number) => void;
  onToggleDone: (id: number) => void;
};

export default function Card({ item, onToggleFavorite, onToggleDone }: Props) {
  return (
    <div
      style={{
        border: "1px solid #ccc",
        margin: 8,
        padding: 16,
        borderRadius: 8,
        minWidth: 200,
      }}
    >
      <h3>{item.text}</h3>
      <p>Concluída: {item.isDone ? "Sim" : "Não"}</p>
      <button
        onClick={() => onToggleFavorite(item.id)}
        style={{ fontSize: 20, marginRight: 8 }}
      >
        {item.isFavorite ? "⭐" : "✯"}
      </button>
      <button onClick={() => onToggleDone(item.id)} style={{ fontSize: 16 }}>
        {item.isDone ? "Desmarcar" : "Concluir"}
      </button>
    </div>
  );
}
