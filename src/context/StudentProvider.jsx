import { useState } from "react";
import StudentContext from "./StudentContext.js";
import etudiantsInitiaux, { imageParDefaut } from "../data/student.js";

function StudentProvider({ children }) {
  // Une seule source de données partagée par toute l'application
  const [etudiants, setEtudiants] = useState(etudiantsInitiaux);

  // Ajouter un étudiant
  const ajouterEtudiant = (nouvelEtudiant) => {
    const etudiantAvecId = {
      id: Date.now(),
      nom: nouvelEtudiant.nom,
      prenom: nouvelEtudiant.prenom,
      email: nouvelEtudiant.email,
      tel: nouvelEtudiant.telephone,
      filiere: nouvelEtudiant.filiere,
      annee: nouvelEtudiant.anneeEtude,
      groupe: nouvelEtudiant.groupe,
      ville: nouvelEtudiant.ville,
      image: nouvelEtudiant.image || imageParDefaut,
    };

    setEtudiants((anciensEtudiants) => [...anciensEtudiants, etudiantAvecId]);
  };

  // Supprimer un étudiant
  const supprimerEtudiant = (id) => {
    setEtudiants((anciensEtudiants) =>
      anciensEtudiants.filter((etudiant) => etudiant.id !== id)
    );
  };

  // Modifier un étudiant existant
  const modifierEtudiant = (id, etudiantModifie) => {
    setEtudiants((anciensEtudiants) =>
      anciensEtudiants.map((etudiant) =>
        etudiant.id === id
          ? {
              ...etudiant,
              nom: etudiantModifie.nom,
              prenom: etudiantModifie.prenom,
              email: etudiantModifie.email,
              tel: etudiantModifie.telephone,
              filiere: etudiantModifie.filiere,
              annee: etudiantModifie.anneeEtude,
              groupe: etudiantModifie.groupe,
              ville: etudiantModifie.ville,
              image: etudiantModifie.image || etudiant.image,
            }
          : etudiant
      )
    );
  };

  return (
    <StudentContext.Provider
      value={{
        etudiants,
        setEtudiants,
        ajouterEtudiant,
        supprimerEtudiant,
        modifierEtudiant,
      }}
    >
      {children}
    </StudentContext.Provider>
  );
}

export default StudentProvider;
