// ============================================================
//  À MODIFIER ICI UNIQUEMENT : ces deux valeurs sont reprises
//  automatiquement sur toutes les pages du site.
// ============================================================
const CONTACT_EMAIL = "[e-mail de contact]";   // ex. : contact@tizh.app
const VERSION_DATE  = "[date]";                 // ex. : 15 janvier 2027
// ============================================================

document.querySelectorAll(".email").forEach(function (el) {
  el.textContent = CONTACT_EMAIL;
  if (el.tagName === "A") {
    var sujet = el.dataset.sujet ? "?subject=" + encodeURIComponent(el.dataset.sujet) : "";
    var corps = el.dataset.corps ? (sujet ? "&" : "?") + "body=" + encodeURIComponent(el.dataset.corps) : "";
    el.href = "mailto:" + CONTACT_EMAIL + sujet + corps;
  }
});

document.querySelectorAll(".version-date").forEach(function (el) {
  el.textContent = VERSION_DATE;
});

document.querySelectorAll(".annee").forEach(function (el) {
  el.textContent = new Date().getFullYear();
});
