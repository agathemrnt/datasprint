export default function Carte() {
  return (
    <main className="carte">
      <h2>Carte interactive</h2>
      <p>
        Explorez notre carte interactive pour visualiser les zones prioritaires et les indicateurs de santé en temps réel.
      </p>
      <div className="iframe-container">
        <iframe
          src="https://ssdprioritaire.shinyapps.io/projet/"
          title="Carte interactive R Shiny"
          width="100%"
          height="90vh"
          style={{ border: "none", borderRadius: "12px" }}
          allowFullScreen
        />
      </div>
    </main>
  );
}

