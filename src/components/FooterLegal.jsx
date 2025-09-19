import { Link } from "react-router-dom";

export default function FooterLegal() {
  return (
    <footer>
      <span>
        © 2025 Mon Site.       
        <Link to="/mentions-legales"> Mentions légales</Link>
      </span>
    </footer>
  );
}
