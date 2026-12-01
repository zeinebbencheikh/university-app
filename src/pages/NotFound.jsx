import { Link } from "react-router-dom";

function NotFound() {
  return (
    <main className="container page">
      <h2 className="section-title">404 — Page introuvable</h2>

      <p className="section-description">
        La page que vous cherchez n'existe pas.
      </p>

      <div className="page-actions">
        <Link className="contact-button" to="/">
          Retour à l'accueil
        </Link>
      </div>
    </main>
  );
}

export default NotFound;
