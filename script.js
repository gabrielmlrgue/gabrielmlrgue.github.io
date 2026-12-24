// Met à jour l'année dans le pied de page
document.getElementById("annee").textContent = new Date().getFullYear();

// Si photo.png est absente, on affiche les initiales à la place
const photo = document.querySelector(".photo img");
const masquer = () => photo.remove();
if (photo.complete && photo.naturalWidth === 0) masquer();
else photo.addEventListener("error", masquer);
