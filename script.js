document.getElementById("annee").textContent = new Date().getFullYear();

const photo = document.querySelector(".photo img");
const masquer = () => photo.remove();
if (photo.complete && photo.naturalWidth === 0) masquer();
else photo.addEventListener("error", masquer);
