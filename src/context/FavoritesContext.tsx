import { createContext, useContext, useState } from "react";
import data from "../data/dados.json";
import type { DataItem } from "../types/Tarefa";

type FavoritesContextType = {
  tarefas: DataItem[];
  toggleFavorite: (id: number) => void;
  toggleDone: (id: number) => void;
  addTarefa: (text: string) => void;
};

const FavoritesContext = createContext<FavoritesContextType | undefined>(
  undefined
);

export function FavoritesProvider({ children }: { children: React.ReactNode }) {
  const [tarefas, setTarefas] = useState<DataItem[]>(data.Tarefas);

  function toggleFavorite(id: number) {
    setTarefas((tarefas) =>
      tarefas.map((t) =>
        t.id === id ? { ...t, isFavorite: !t.isFavorite } : t
      )
    );
  }

  function toggleDone(id: number) {
    setTarefas((tarefas) =>
      tarefas.map((t) => (t.id === id ? { ...t, isDone: !t.isDone } : t))
    );
  }

  function addTarefa(text: string) {
    const nova = {
      id: Date.now(),
      text,
      isDone: false,
      isFavorite: false,
    };
    setTarefas((tarefas) => [...tarefas, nova]);
  }

  return (
    <FavoritesContext.Provider
      value={{ tarefas, toggleFavorite, toggleDone, addTarefa }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (!context)
    throw new Error("useFavorites deve ser usado dentro do FavoritesProvider");
  return context;
}
