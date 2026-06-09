import { Link } from "react-router-dom";

// Capçalera que apareix a totes les pàgines
function Header() {
  return (
    <header>
      <h1>Mini Store 🎌</h1>
      {/* Menú de navegació principal */}
      <nav>
        <Link to="/">Inici</Link>
        <Link to="/products">Productes</Link>
        <Link to="/contact">Contacte</Link>
      </nav>
    </header>
  );
}

export default Header;