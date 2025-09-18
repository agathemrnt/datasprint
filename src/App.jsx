import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import FooterLegal from "./components/FooterLegal";
import Accueil from "./pages/Accueil";
import Carte from "./pages/Carte";
import MentionsLegales from "./pages/MentionsLegales";

export default function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Accueil />} />
        <Route path="/carte" element={<Carte />} />
        <Route path="/mentions-legales" element={<MentionsLegales />} />
      </Routes>
      <FooterLegal />
    </Router>
  );
}
