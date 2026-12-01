import { useContext } from "react";
import { Link, useParams } from "react-router-dom";
import StudentContext from "../context/StudentContext.js";

function DetailEtudiant() {
  // Récupérer l'identifiant présent dans l'URL : /etudiants/:id
  const { id } = useParams();

  // Accéder directement à la liste partagée
  const { etudiants } = useContext(StudentContext);

  const etudiant = etudiants.find((e) => e.id === Number(id));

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
            src={etudiant.image}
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
            <strong>Téléphone :</strong> {etudiant.tel}
          </p>
          <p>
            <strong>Filière :</strong> {etudiant.filiere}
          </p>
          <p>
            <strong>Année d'étude :</strong> {etudiant.annee}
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
