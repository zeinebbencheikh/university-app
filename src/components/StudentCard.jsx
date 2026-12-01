
import { useContext, useState } from "react";
import { Link } from "react-router-dom";
import StudentContext from "../context/StudentContext.js";
import { imageParDefaut } from "../data/student.js";

function StudentCard({
  id,
  etudiant,
  nom,
  email,
  tel,
  filiere,
  annee,
  groupe,
  ville,
  image,
  onModifier,
}) {
  // La suppression est récupérée directement depuis le contexte
  const { supprimerEtudiant } = useContext(StudentContext);

  // État des coordonnées
  const [coordonneesVisibles, setCoordonneesVisibles] = useState(false);

  // Afficher ou masquer les coordonnées
  const basculerInformations = () => {
    setCoordonneesVisibles(!coordonneesVisibles);
  };

  return (
    <article className="student-card">
      <div className="student-card-header">
        <img
          className="student-image"
          src={image || imageParDefaut}
          alt={`Photo de ${nom}`}
        />

        <span className="student-badge">Étudiant</span>
      </div>

      <h3>{nom}</h3>

      <div className="student-information">
        {coordonneesVisibles && (
          <>
            <p>
              <strong>Email :</strong>
              <a href={`mailto:${email}`}>{email}</a>
            </p>

            <p>
              <strong>Téléphone :</strong>
              <a href={`tel:${(tel || "").replaceAll(" ", "")}`}>{tel}</a>
            </p>
          </>
        )}

        <p>
          <strong>Filière :</strong> {filiere}
        </p>

        <p>
          <strong>Année d'étude :</strong> {annee}
        </p>

        <p>
          <strong>Groupe :</strong> {groupe}
        </p>

        <p>
          <strong>Ville :</strong> {ville}
        </p>
      </div>

      <div className="student-actions">
        <button onClick={basculerInformations}>
          {coordonneesVisibles
            ? "Masquer les coordonnées"
            : "Afficher les coordonnées"}
        </button>

        <Link className="contact-button" to={`/etudiants/${id}`}>
          Voir détails
        </Link>

        <a className="contact-button" href={`mailto:${email}`}>
          Contactez-moi
        </a>

        <button onClick={() => onModifier(etudiant)}>
          Modifier
        </button>

        <button onClick={() => supprimerEtudiant(id)}>
          Supprimer
        </button>
      </div>
    </article>
  );
}

export default StudentCard;
