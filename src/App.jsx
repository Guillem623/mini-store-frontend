import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductDetail from "./pages/ProductDetail";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

// Component principal que defineix les rutes de l'aplicació
function App() {
  return (
    <BrowserRouter>

      {/* El Header apareix a totes les pàgines */}
      <Header />

      {/* Aquí es carrega la pàgina segons la URL */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/products/:id" element={<ProductDetail />} />
        <Route path="/contact" element={<Contact />} />

        {/* Qualsevol URL que no existeixi mostrarà el NotFound */}
        <Route path="*" element={<NotFound />} />
      </Routes>

      {/* El Footer apareix a totes les pàgines */}
      <Footer />

    </BrowserRouter>
  );
}

export default App;