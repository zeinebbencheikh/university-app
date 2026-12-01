import { useEffect, useState } from "react";
import StudentContext from "./StudentContext.js";
import {
  getStudents,
  addStudent,
  updateStudent,
  deleteStudent,
} from "../services/studentService.js";

// Message lisible : fetch() lève une TypeError quand le serveur ne répond pas
function messageErreur(err) {
  if (err instanceof TypeError) {
    return "Impossible de contacter le serveur. Vérifiez que le backend est démarré sur http://localhost:3000.";
  }
  return err.message;
}

function StudentProvider({ children }) {
  // Liste des étudiants récupérée depuis l'API
  const [etudiants, setEtudiants] = useState([]);
  // true pendant le chargement des données
  const [loading, setLoading] = useState(true);
  // Message d'erreur éventuel
  const [error, setError] = useState(null);

  // Incrémenté pour relancer le chargement (bouton « Réessayer »)
  const [tentative, setTentative] = useState(0);

  // Récupérer les étudiants au montage du Provider (et à chaque nouvelle tentative)
  useEffect(() => {
    let annule = false;

    getStudents()
      .then((data) => {
        if (!annule) {
          setEtudiants(data);
          setError(null);
        }
      })
      .catch((err) => {
        if (!annule) {
          setError(messageErreur(err));
        }
      })
      .finally(() => {
        if (!annule) {
          setLoading(false);
        }
      });

    // Nettoyage : ignorer la réponse si le composant est démonté
    return () => {
      annule = true;
    };
  }, [tentative]);

  // Recharger après une erreur
  const rechargerEtudiants = () => {
    setLoading(true);
    setError(null);
    setTentative((t) => t + 1);
  };

  // Ajouter un étudiant (POST) — retourne true si l'opération a réussi
  const ajouterEtudiant = async (nouvelEtudiant) => {
    try {
      const etudiantCree = await addStudent(nouvelEtudiant);
      setEtudiants((anciens) => [...anciens, etudiantCree]);
      setError(null);
      return true;
    } catch (err) {
      setError(messageErreur(err));
      return false;
    }
  };

  // Modifier un étudiant (PUT)
  const modifierEtudiant = async (id, etudiantModifie) => {
    try {
      const ancien = etudiants.find((e) => e.id === id);
      const etudiantComplet = {
        ...ancien,
        ...etudiantModifie,
        id,
        // Garder l'ancienne photo si aucune nouvelle n'a été choisie
        image: etudiantModifie.image || ancien?.image || "",
      };

      const etudiantMisAJour = await updateStudent(id, etudiantComplet);
      setEtudiants((anciens) =>
        anciens.map((e) => (e.id === id ? etudiantMisAJour : e))
      );
      setError(null);
      return true;
    } catch (err) {
      setError(messageErreur(err));
      return false;
    }
  };

  // Supprimer un étudiant (DELETE)
  const supprimerEtudiant = async (id) => {
    try {
      await deleteStudent(id);
      setEtudiants((anciens) => anciens.filter((e) => e.id !== id));
      setError(null);
      return true;
    } catch (err) {
      setError(messageErreur(err));
      return false;
    }
  };

  return (
    <StudentContext.Provider
      value={{
        etudiants,
        loading,
        error,
        rechargerEtudiants,
        ajouterEtudiant,
        modifierEtudiant,
        supprimerEtudiant,
      }}
    >
      {children}
    </StudentContext.Provider>
  );
}

export default StudentProvider;
