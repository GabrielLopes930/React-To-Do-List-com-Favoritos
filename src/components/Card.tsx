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
        textAlign: "center",
        backgroundColor: item.isDone ? "#f0f0f0" : "white",
      }}
    >
      <h3 style={{ textDecoration: item.isDone ? "line-through" : "none" }}>
        {item.text}
      </h3>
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
