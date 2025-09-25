import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={{ margin: "2rem", textAlign: "center" }}>
      <Link to="/tarefas">Tarefas</Link> |{" "}
      <Link to="/favoritos">Favoritos</Link>
    </nav>
  );
}
