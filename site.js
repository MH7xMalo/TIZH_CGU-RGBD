// ============================================================
//  À MODIFIER ICI UNIQUEMENT : ces deux valeurs sont reprises
//  automatiquement sur toutes les pages du site.
// ============================================================
const CONTACT_EMAIL = "[e-mail de contact]";   // ex. : contact@tizh.app
const VERSION_DATE  = "[date]";                 // ex. : 15 janvier 2027

// Connexion à Supabase (page de suppression de compte)
// L'URL se trouve dans Supabase › Project Settings › Data API (ex. : https://abcd1234.supabase.co)
const SUPABASE_URL = "https://kxpvhlrvetpebwmdkgqy.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_pmrvluLMJT0p7th0I8mWNA_qSjr64WP";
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
