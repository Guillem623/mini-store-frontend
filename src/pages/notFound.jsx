import { Link } from "react-router-dom";
import Seo from "../components/Seo";

function NotFound() {
  return (
    <main>
      <Seo
        title="Pàgina no trobada | Mini Store"
        description="Aquesta pàgina no existeix."
      />
      <div className="not-found">
        <h1>404</h1>
        <p>La pàgina que busques no existeix.</p>
        <Link to="/" className="btn">Tornar a l'inici</Link>
      </div>
    </main>
  );
}

export default NotFound;