import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Products from "../pages/Products";

// Comprovem que el catàleg renderitza els productes correctament
test("mostra els productes del catàleg", function() {
  // Renderitzem el component Products dins d'un MemoryRouter
  // perquè els Links de dins funcionin
  render(
    <MemoryRouter>
      <Products />
    </MemoryRouter>
  );

  // Comprovem que apareixen els noms dels productes a la pantalla
  expect(screen.getByText("Figura Naruto")).toBeInTheDocument();
  expect(screen.getByText("Figura Goku")).toBeInTheDocument();
  expect(screen.getByText("Figura Luffy")).toBeInTheDocument();
});