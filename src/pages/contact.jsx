import { useState } from "react";
import Seo from "../components/Seo";

function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    const newErrors = {};

    if (name === "") { newErrors.name = "El nom és obligatori."; }
    if (email === "") { newErrors.email = "L'email és obligatori."; }
    if (message === "") { newErrors.message = "El missatge és obligatori."; }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setSubmitted(true);
  }

  if (submitted === true) {
    return (
      <main>
        <h1>Gràcies pel teu missatge!</h1>
        <p>Ens posarem en contacte amb tu aviat.</p>
      </main>
    );
  }

  return (
    <main>
      <Seo
        title="Contacte | Mini Store"
        description="Posa't en contacte amb nosaltres."
      />
      <h1>Contacte</h1>
      <form onSubmit={handleSubmit} style={{ maxWidth: "500px", marginTop: "24px" }}>

        <div className="form-group">
          <label htmlFor="name">Nom</label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={function(e) { setName(e.target.value); }}
          />
          {errors.name && <p className="error">{errors.name}</p>}
        </div>

        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={function(e) { setEmail(e.target.value); }}
          />
          {errors.email && <p className="error">{errors.email}</p>}
        </div>

        <div className="form-group">
          <label htmlFor="message">Missatge</label>
          <textarea
            id="message"
            value={message}
            onChange={function(e) { setMessage(e.target.value); }}
          />
          {errors.message && <p className="error">{errors.message}</p>}
        </div>

        <button type="submit">Enviar</button>
      </form>
    </main>
  );
}

export default Contact;