export default function CarteShinyFake() {
  return (
    <div style={{ width: "100%", height: "600px", border: "1px solid #ccc" }}>
      <iframe
        src="https://www.openstreetmap.org/export/embed.html"
        width="100%"
        height="100%"
        title="Carte Shiny (factice)"
        style={{ border: "0" }}
      ></iframe>
    </div>
  );
}
