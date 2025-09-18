import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav>
      <h1>Mon Site</h1>
      <div>
        <Link to="/">Accueil</Link>
        <Link to="/carte">Carte</Link>
      </div>
    </nav>
  );
}
