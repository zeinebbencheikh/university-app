// Adresse de l'API REST (JSON Server) : http://localhost:3000/students
const API_URL = "http://localhost:3000/students";

// GET : récupérer tous les étudiants
export async function getStudents() {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Erreur lors du chargement des étudiants");
  }

  return await response.json();
}

// GET : récupérer un étudiant selon son identifiant
export async function getStudent(id) {
  const response = await fetch(`${API_URL}/${id}`);

  if (!response.ok) {
    throw new Error("Étudiant introuvable");
  }

  return await response.json();
}

// POST : ajouter un étudiant (JSON Server génère l'id automatiquement)
export async function addStudent(student) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(student),
  });

  if (!response.ok) {
    throw new Error("Erreur lors de l'ajout de l'étudiant");
  }

  return await response.json();
}

// PUT : remplacer les informations d'un étudiant existant
export async function updateStudent(id, student) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(student),
  });

  if (!response.ok) {
    throw new Error("Erreur lors de la modification de l'étudiant");
  }

  return await response.json();
}

// DELETE : supprimer un étudiant
export async function deleteStudent(id) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Erreur lors de la suppression de l'étudiant");
  }
}
