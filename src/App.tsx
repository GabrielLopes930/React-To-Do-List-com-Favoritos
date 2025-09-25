import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Tarefas from "./pages/Home";
import Favoritos from "./pages/Favoritos";
import { FavoritesProvider } from "./context/FavoritesContext";

export default function App() {
  return (
    <FavoritesProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/tarefas" element={<Tarefas />} />
          <Route path="/favoritos" element={<Favoritos />} />
          <Route path="*" element={<Navigate to="/tarefas" />} />
        </Routes>
      </BrowserRouter>
    </FavoritesProvider>
  );
}
