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
            <h1 className="hero-title">Santé en Seine-Saint-Denis : voir, comprendre, agir</h1>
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
  <h2>Notre projet</h2>
  <p>
    Notre plateforme est née d’un constat simple : certains territoires cumulent des difficultés sociales et un manque d’accès aux soins. 
    La <strong>Seine-Saint-Denis</strong> illustre parfaitement ce paradoxe : département le plus pauvre de France, c’est aussi le premier désert médical du pays.
  </p>
  <p>
    Notre objectif est de fournir aux décideurs publics, aux associations et aux citoyens un 
    <strong>outil de visualisation et d’analyse</strong> qui met en relation plusieurs données essentielles :
  </p>
  <ul>
    <li>Les <strong>Quartiers Prioritaires de la Politique de la Ville (QPV)</strong>,</li>
    <li>Les <strong>Zones d’Intervention Prioritaires (ZIP)</strong> définies par l’ARS,</li>
    <li>D’autres indicateurs sociaux, environnementaux et sanitaires.</li>
  </ul>
  <p>
    Grâce à une <strong>cartographie interactive</strong> et des <strong>rapports d’analyse</strong>, notre solution permet de mieux comprendre où se concentrent les besoins en matière de santé, afin de cibler plus efficacement les interventions.
  </p>

  <h3>La Seine-Saint-Denis : un territoire en première ligne</h3>
  <ul>
    <li><strong>1,68 million</strong> d’habitants en 2023, près de <strong>1,8 million</strong> attendus en 2040 (Insee).</li>
    <li><strong>693 000</strong> habitants vivent en QPV, soit <strong>41,9 %</strong> de la population départementale.</li>
    <li><strong>28 %</strong> de taux de pauvreté (contre 14 % au niveau national).</li>
    <li>Population jeune mais vieillissement rapide.</li>
    <li>Conditions environnementales dégradées : pollution, vétusté du parc immobilier, bruit.</li>
  </ul>
  <p>Conséquences sur la santé :</p>
  <ul>
    <li><strong>20,8 %</strong> des habitants en affection longue durée (CPAM, 2023).</li>
    <li>Taux plus élevés de diabète, obésité et maladies chroniques.</li>
    <li>Moins bon dépistage du cancer.</li>
    <li>Surmortalité néonatale, espérance de vie plus faible.</li>
    <li>Offre médicale déficitaire : <strong>99 généralistes</strong> et <strong>138 spécialistes</strong> pour 100 000 habitants.</li>
  </ul>

  <h3>Comprendre les indicateurs</h3>
  <h4>Les QPV</h4>
  <p>
    Définis par la pauvreté monétaire, le chômage et le taux de familles monoparentales. 
    Leur mission première n’est pas la santé, mais précarité sociale et inégalités de santé sont intimement liées.
  </p>

  <h4>L’APL (Accessibilité Potentielle Localisée)</h4>
  <p>Un indicateur de proximité entre offre et demande de soins. Ses limites :</p>
  <ul>
    <li>Suppose des déplacements uniformes.</li>
    <li>Ignore les médecins qui ne prennent plus de patients.</li>
    <li>Ne considère pas les dépassements d’honoraires.</li>
  </ul>

  <h4>Les ZIP (Zones d’Intervention Prioritaires)</h4>
  <p>
    Définies par l’ARS, elles accordent des aides financières aux médecins. 
    Contrairement à l’APL, elles tiennent compte de :
  </p>
  <ul>
    <li>L’âge des médecins,</li>
    <li>La morbidité de la population,</li>
    <li>L’indice de développement humain.</li>
  </ul>
  <p>
    Mais elles ne sont pas directement reliées aux QPV, limitant leur efficacité dans des zones de grande pauvreté.
  </p>

  <h3>Notre contribution</h3>
  <p>Nous mettons en relation les QPV et les ZIP pour identifier les zones cumulant pauvreté et désert médical.</p>
  <ul>
    <li>Une <strong>cartographie interactive</strong>, accessible à tous.</li>
    <li>Des <strong>rapports d’analyse détaillés</strong> pour les décideurs.</li>
    <li>Un accès élargi aux citoyens et associations locales.</li>
  </ul>
  <p>
    En donnant une vision claire et partagée, notre outil vise à <strong>réduire les inégalités de santé</strong> dans des territoires comme la Seine-Saint-Denis… et demain, ailleurs en France.
  </p>
    <h3>Visualisation</h3>
  <div className="rapport-graphique">
    <img src="/src/assets/graphiques.png" alt="Graphique illustratif du projet" />
    <p className="caption">Évolution des indicateurs et disparités territoriales</p>
  </div>
</section>

    </>
  );
}
