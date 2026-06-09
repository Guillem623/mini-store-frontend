import { render, screen, fireEvent } from "@testing-library/react";
import Contact from "../pages/Contact";

// Comprovem que el formulari valida els camps buits
test("mostra errors si s'envia el formulari buit", function() {
  // Renderitzem el component Contact
  render(<Contact />);

  // Simulem que l'usuari prem el botó Enviar sense omplir res
  fireEvent.click(screen.getByText("Enviar"));

  // Comprovem que apareixen els missatges d'error
  expect(screen.getByText("El nom és obligatori.")).toBeInTheDocument();
  expect(screen.getByText("L'email és obligatori.")).toBeInTheDocument();
  expect(screen.getByText("El missatge és obligatori.")).toBeInTheDocument();
});