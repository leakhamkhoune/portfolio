// Les boutons suivent le même ordre que les appartements.
const boutons = document.querySelectorAll(".zoomer");
const galerie = document.querySelector("#galerie");
const grandePhoto = document.querySelector("#grande-photo");
const legende = document.querySelector("#legende");
let numero = 0;

function afficherPhoto(position) {
  // Après la dernière photo, on revient à la première.
  numero = (position + boutons.length) % boutons.length;
  const logement = boutons[numero].closest("article");
  const miniature = logement.querySelector("img");
  grandePhoto.src = miniature.src;
  grandePhoto.alt = miniature.alt;
  const titre = logement.querySelector("h3").textContent;
  legende.textContent = titre + " · " + (numero + 1) + " / " + boutons.length;
}

boutons.forEach(function (bouton, position) {
  bouton.addEventListener("click", function () {
    afficherPhoto(position);
    galerie.showModal();
  });
});

document.querySelector("#precedente").onclick = function () { afficherPhoto(numero - 1); };
document.querySelector("#suivante").onclick = function () { afficherPhoto(numero + 1); };
document.querySelector("#fermer").onclick = function () { galerie.close(); };
galerie.addEventListener("keydown", function (event) {
  if (event.key === "ArrowLeft") afficherPhoto(numero - 1);
  if (event.key === "ArrowRight") afficherPhoto(numero + 1);
});

// Formulaire de contact
const formulaire = document.querySelector("#formulaire-contact");

formulaire.addEventListener("submit", function (event) {
  event.preventDefault();

  const nom = document.querySelector("#nom").value;
  const email = document.querySelector("#email").value;
  const message = document.querySelector("#message").value;

  const destinataire = "contact@example.com";
  const sujet = "Demande de renseignements – Le Petit Vincennes";
  const contenu = "Nom : " + nom + "\nE-mail : " + email + "\n\n" + message;

  window.location.href = "mailto:" + destinataire
    + "?subject=" + encodeURIComponent(sujet)
    + "&body=" + encodeURIComponent(contenu);
});
