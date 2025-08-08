const messages = [
  "La ponctualité est la clé du succès académique.",
  "Chaque absence est une opportunité d'apprentissage perdue.",
  "Être présent, c’est déjà progresser.",
  "L’assiduité ouvre la porte à l’excellence."
];

let index = 0;
const sensibilisationMessage = document.getElementById("sensibilisation-message");

// Affiche le premier message au chargement
sensibilisationMessage.textContent = messages[0];

setInterval(() => {
  // Effet de disparition (opacity 0)
  sensibilisationMessage.style.opacity = 0;

  setTimeout(() => {
    // Changement du texte au bout de 500ms
    index = (index + 1) % messages.length;
    sensibilisationMessage.textContent = messages[index];

    // Effet de réapparition (opacity 1)
    sensibilisationMessage.style.opacity = 1;
  }, 500);
}, 4000);
