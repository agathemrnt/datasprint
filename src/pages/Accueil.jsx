import { useRef } from "react";
import { Link } from "react-router-dom"; // <- pour le lien vers la page Carte
import CarteImage from "../assets/CarteSSD.webp";

export default function Accueil() {
  const rapportRef = useRef(null);

  const scrollToRapport = () => {
    rapportRef.current.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <div className="hero">
        {/* Partie gauche */}
        <div className="hero-left">
            <h1 className="hero-title">Rapport 2025</h1>
            <p className="hero-text">
            Bienvenue sur le site de présentation du rapport. Découvrez les points clés et analyses.
            </p>
            <button className="scroll-button" onClick={scrollToRapport}>
            ↓
            </button>

            {/* Bouton Carte à cheval */}
            <Link to="/carte" className="carte-button">Carte</Link>
        </div>

        {/* Partie droite */}
        <div className="hero-right">
            <img src={CarteImage} alt="Carte de la Seine-Saint-Denis" />
        </div>
        </div>




      {/* Section rapport détaillé */}
      <section className="rapport" ref={rapportRef}>
        <h2>Le rapport</h2>
        <p>
          Ici tu peux mettre ton contenu détaillé : texte, graphiques, tableaux…
        </p>
      </section>
    </>
  );
}
