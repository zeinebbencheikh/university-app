import monImage from "../assets/image.jpg";
import monImag from "../assets/image.png";
import mon from "../assets/img.png";

// Image utilisée par défaut lorsqu'aucune photo n'est choisie
export const imageParDefaut = mon;

// Données initiales des étudiants
const etudiantsInitiaux = [
  {
    id: 1,
    nom: "zeineb",
    prenom: "ben cheikh",
    email: "zeinebbencheikh98@gmail.com",
    tel: "+216 95020064",
    filiere: "Génie logiciel et systèmes d'information",
    annee: "2026/2027",
    groupe: "GLSI2D",
    ville: "Mahdia",
    image: monImage,
  },
  {
    id: 2,
    nom: "Slim",
    prenom: "Boubaker",
    email: "slim.boubaker@example.com",
    tel: "+216 20 111 222",
    filiere: "Informatique",
    annee: "2026/2027",
    groupe: "GLSI2D",
    ville: "Mahdia",
    image: mon,
  },
  {
    id: 3,
    nom: "Sarra",
    prenom: "Trabelsi",
    email: "sarra.trabelsi@example.com",
    tel: "+216 21 333 444",
    filiere: "Génie logiciel",
    annee: "2026/2027",
    groupe: "GLSI2D",
    ville: "Nabeul",
    image: monImag,
  },
];

export default etudiantsInitiaux;
