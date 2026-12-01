import { useContext } from "react";
import { Link } from "react-router-dom";
import StudentContext from "../context/StudentContext.js";

function Home() {
  const { etudiants } = useContext(StudentContext);

  return (
    <main className="container page">
      <h2 className="section-title">Bienvenue</h2>

      <p className="section-description">
        Application de gestion des étudiants — GLSI 2, année universitaire
        2026/2027.
      </p>

      <p className="page-text">
        Cette application permet de consulter la liste des étudiants,
        d'ajouter, de modifier ou de supprimer un étudiant, et d'afficher les
        détails de chacun.
      </p>

      <p className="page-text">
        Nombre d'étudiants inscrits : <strong>{etudiants.length}</strong>
      </p>

      <div className="page-actions">
        <Link className="contact-button" to="/etudiants">
          Voir la liste des étudiants
        </Link>
      </div>
    </main>
  );
}

export default Home;
