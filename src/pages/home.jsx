import Seo from "../components/Seo";
import { Link } from "react-router-dom";

function Home() {
  return (
    <main>
      <Seo
        title="Inici | Mini Store"
        description="Benvingut a Mini Store, la teva botiga de figures d'anime."
      />
      <div className="home-hero">
        <h1>Benvingut a Mini Store 🎌</h1>
        <p>La millor botiga de figures d&apos;anime en línia.</p>
        <Link to="/products" className="btn">Veure catàleg</Link>
      </div>
    </main>
  );
}

export default Home;