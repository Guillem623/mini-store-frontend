import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";

// Punt d'entrada de l'aplicació
// Busca l'element amb id "root" al index.html i hi munta l'app
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);