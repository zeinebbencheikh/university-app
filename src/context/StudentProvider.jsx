import { useEffect, useState } from "react";
import StudentContext from "./StudentContext.js";
import {
  getStudents,
  addStudent,
  updateStudent,
  deleteStudent,
} from "../services/studentService.js";

function messageErreur(err) {
  if (err instanceof TypeError) {
    return "Impossible de contacter le serveur. Vérifiez que le backend est démarré sur http://localhost:3000.";
  }
  return err.message;
}

function StudentProvider({ children }) {
  const [etudiants, setEtudiants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [tentative, setTentative] = useState(0);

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

    return () => {
      annule = true;
    };
  }, [tentative]);

  const rechargerEtudiants = () => {
    setLoading(true);
    setError(null);
    setTentative((t) => t + 1);
  };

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

  const modifierEtudiant = async (id, etudiantModifie) => {
    try {
      const ancien = etudiants.find((e) => e.id === id);
      const etudiantComplet = {
        ...ancien,
        ...etudiantModifie,
        id,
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
