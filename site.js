// ============================================================
//  À MODIFIER ICI UNIQUEMENT : ces valeurs sont reprises
//  automatiquement sur toutes les pages, dans toutes les langues.
// ============================================================
const CONTACT_EMAIL = "contact@tizh.app";

// Date de version des CGU et de la politique de confidentialité,
// au format AAAA-MM-JJ (ex. : "2027-01-15"). Elle s'affiche
// automatiquement dans la langue de chaque page.
const VERSION_DATE = "[date]";

// Connexion à Supabase (pages de suppression de compte et de mot de passe)
const SUPABASE_URL = "https://kxpvhlrvetpebwmdkgqy.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_pmrvluLMJT0p7th0I8mWNA_qSjr64WP";
// ============================================================

var LANGUE = document.documentElement.lang || "fr";

document.querySelectorAll(".email").forEach(function (el) {
  el.textContent = CONTACT_EMAIL;
  if (el.tagName === "A") {
    var sujet = el.dataset.sujet ? "?subject=" + encodeURIComponent(el.dataset.sujet) : "";
    el.href = "mailto:" + CONTACT_EMAIL + sujet;
  }
});

document.querySelectorAll(".version-date").forEach(function (el) {
  var texte = VERSION_DATE;
  if (/^\d{4}-\d{2}-\d{2}$/.test(VERSION_DATE)) {
    try {
      texte = new Intl.DateTimeFormat(LANGUE, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })
        .format(new Date(VERSION_DATE + "T00:00:00Z"));
    } catch (e) { /* on garde la date brute */ }
  }
  el.textContent = texte;
});

document.querySelectorAll(".annee").forEach(function (el) {
  el.textContent = new Date().getFullYear();
});

// Sélecteur de langue : se ferme quand on clique ailleurs ou avec Échap
(function () {
  var menu = document.querySelector("details.langue");
  if (!menu) return;
  document.addEventListener("click", function (e) {
    if (menu.open && !menu.contains(e.target)) menu.open = false;
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && menu.open) { menu.open = false; menu.querySelector("summary").focus(); }
  });
  // on retient le choix pour les prochaines visites
  menu.querySelectorAll("a[hreflang]").forEach(function (a) {
    a.addEventListener("click", function () {
      try { localStorage.setItem("tizh-langue", a.getAttribute("hreflang")); } catch (e) {}
    });
  });
})();
