import { useEffect } from "react";
import PropTypes from "prop-types";

// Component que canvia el títol i la descripció de la pàgina per al SEO
// Rep el títol i la descripció com a props
function Seo({ title, description }) {

  // useEffect s'executa cada vegada que canvien el títol o la descripció
  useEffect(() => {

    // Canvia el títol que apareix a la pestanya del navegador
    document.title = title;

    // Busca l'etiqueta <meta name="description"> al HTML
    let metaDescription = document.querySelector("meta[name='description']");

    // Si no existeix, la creem
    if (metaDescription === null) {
      metaDescription = document.createElement("meta");
      metaDescription.setAttribute("name", "description");
      document.head.appendChild(metaDescription);
    }

    // Posem el text de la descripció
    metaDescription.setAttribute("content", description);

  }, [title, description]);

  // Aquest component no mostra res a la pantalla
  return null;
}

// Definim el tipus de cada prop
Seo.propTypes = {
  title: PropTypes.string,
  description: PropTypes.string,
};

export default Seo;