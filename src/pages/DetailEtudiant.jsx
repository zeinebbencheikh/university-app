import { useContext } from "react";
import { Link, useParams } from "react-router-dom";
import StudentContext from "../context/StudentContext.js";
import { imageParDefaut } from "../data/student.js";

function DetailEtudiant() {
  // Récupérer l'identifiant présent dans l'URL : /etudiants/:id
  const { id } = useParams();

  // Accéder directement à la liste partagée
  const { etudiants, loading, error } = useContext(StudentContext);

  // Les identifiants générés par JSON Server sont des chaînes
  const etudiant = etudiants.find((e) => String(e.id) === id);

  if (loading) {
    return (
      <main className="container page">
        <p className="message">Chargement de l'étudiant...</p>
      </main>
    );
  }

  if (error && !etudiant) {
    return (
      <main className="container page">
        <div className="message message-error" role="alert">
          <p>{error}</p>
        </div>
        <div className="page-actions">
          <Link className="contact-button" to="/etudiants">
            Retour à la liste
          </Link>
        </div>
      </main>
    );
  }

  if (!etudiant) {
    return (
      <main className="container page">
        <h2 className="section-title">Étudiant introuvable</h2>
        <p className="section-description">
          Aucun étudiant ne correspond à l'identifiant {id}.
        </p>
        <div className="page-actions">
          <Link className="contact-button" to="/etudiants">
            Retour à la liste
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="container page">
      <h2 className="section-title">Détails de l'étudiant</h2>

      <article className="student-card student-detail">
        <div className="student-card-header">
          <img
            className="student-image"
            src={etudiant.image || imageParDefaut}
            alt={`Photo de ${etudiant.nom} ${etudiant.prenom}`}
          />
          <span className="student-badge">Étudiant</span>
        </div>

        <h3>
          {etudiant.nom} {etudiant.prenom}
        </h3>

        <div className="student-information">
          <p>
            <strong>Identifiant :</strong> {etudiant.id}
          </p>
          <p>
            <strong>Email :</strong>{" "}
            <a href={`mailto:${etudiant.email}`}>{etudiant.email}</a>
          </p>
          <p>
            <strong>Téléphone :</strong> {etudiant.telephone}
          </p>
          <p>
            <strong>Filière :</strong> {etudiant.filiere}
          </p>
          <p>
            <strong>Année d'étude :</strong> {etudiant.anneeEtude}
          </p>
          <p>
            <strong>Groupe :</strong> {etudiant.groupe}
          </p>
          <p>
            <strong>Ville :</strong> {etudiant.ville}
          </p>
        </div>

        <div className="student-actions">
          <Link className="contact-button" to="/etudiants">
            Retour à la liste
          </Link>
        </div>
      </article>
    </main>
  );
}

export default DetailEtudiant;
