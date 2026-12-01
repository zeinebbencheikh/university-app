import { useContext, useState } from "react";
import StudentContext from "../context/StudentContext.js";
import StudentCard from "../components/StudentCard.jsx";
import StudentForm from "../components/StudentForm.jsx";

function Etudiants() {
  // Données partagées récupérées depuis le contexte (plus de props)
  const { etudiants, ajouterEtudiant, modifierEtudiant } =
    useContext(StudentContext);

  // États propres à cette page
  const [recherche, setRecherche] = useState("");
  const [afficherFormulaire, setAfficherFormulaire] = useState(false);
  const [etudiantAModifier, setEtudiantAModifier] = useState(null);

  // Ajouter un étudiant puis fermer le formulaire
  const handleAjouter = (nouvelEtudiant) => {
    ajouterEtudiant(nouvelEtudiant);
    setAfficherFormulaire(false);
  };

  // Sélectionner un étudiant à modifier
  const selectionnerEtudiant = (etudiant) => {
    setEtudiantAModifier(etudiant);
    setAfficherFormulaire(true);
  };

  // Enregistrer les modifications
  const handleModifier = (etudiantModifie) => {
    modifierEtudiant(etudiantAModifier.id, etudiantModifie);
    setEtudiantAModifier(null);
    setAfficherFormulaire(false);
  };

  // Filtrer par filière
  const etudiantsFiltres = etudiants.filter((etudiant) =>
    etudiant.filiere.toLowerCase().includes(recherche.trim().toLowerCase())
  );

  return (
    <main className="container">
      <h2 className="section-title">Liste des étudiants</h2>

      <p className="section-description">
        Année universitaire 2026/2027 — GLSI 2
      </p>

      <div className="toolbar">
        <input
          className="search-input"
          type="text"
          placeholder="Filtrer par filière..."
          value={recherche}
          onChange={(e) => setRecherche(e.target.value)}
        />

        <button
          onClick={() => {
            setAfficherFormulaire(!afficherFormulaire);
            setEtudiantAModifier(null);
          }}
        >
          {afficherFormulaire ? "Annuler" : "Ajouter un étudiant"}
        </button>
      </div>

      {/* Formulaire d'ajout ou de modification */}
      {afficherFormulaire && (
        <StudentForm
          key={etudiantAModifier ? etudiantAModifier.id : "nouveau"}
          onAjouterEtudiant={handleAjouter}
          etudiantAModifier={etudiantAModifier}
          onModifierEtudiant={handleModifier}
        />
      )}

      <section className="students-list">
        {etudiantsFiltres.map((student) => (
          <StudentCard
            key={student.id}
            id={student.id}
            etudiant={student}
            nom={`${student.nom} ${student.prenom}`}
            email={student.email}
            tel={student.tel}
            filiere={student.filiere}
            annee={student.annee}
            groupe={student.groupe}
            ville={student.ville}
            image={student.image}
            onModifier={selectionnerEtudiant}
          />
        ))}
      </section>

      {etudiantsFiltres.length === 0 && (
        <p className="section-description">
          Aucun étudiant ne correspond à cette filière.
        </p>
      )}
    </main>
  );
}

export default Etudiants;
