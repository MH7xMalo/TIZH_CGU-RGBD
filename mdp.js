// Page « Nouveau mot de passe » : logique commune à toutes les langues.
// Les textes affichés viennent de window.T, défini dans chaque page.
(function () {
  var T = window.T || {};

  // On lit le lien reçu par e-mail avant que Supabase ne le nettoie
  var hash = new URLSearchParams(window.location.hash.slice(1));
  var lienRecuperation = hash.get("type") === "recovery";
  var erreurLien = hash.get("error_description");

  var client = supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
    auth: { flowType: "implicit", detectSessionInUrl: true, persistSession: false, autoRefreshToken: false }
  });

  var form = document.getElementById("form-mdp");
  var btn = document.getElementById("btn-valider");
  var message = document.getElementById("message");

  function afficher(texte, type) {
    message.textContent = texte || "";
    message.className = "message" + (type ? " " + type : "");
  }

  (async function () {
    var res = await client.auth.getSession();
    document.getElementById("chargement").classList.add("cache");

    if (erreurLien || !lienRecuperation || !res.data.session) {
      afficher(T.lienInvalide, "erreur");
      document.getElementById("suite").classList.remove("cache");
      return;
    }
    form.classList.remove("cache");
  })();

  form.addEventListener("submit", async function (e) {
    e.preventDefault();
    var mdp1 = document.getElementById("mdp1").value;
    var mdp2 = document.getElementById("mdp2").value;

    if (mdp1 !== mdp2) { afficher(T.differents, "erreur"); return; }

    var libelle = btn.textContent;
    btn.disabled = true;
    btn.textContent = T.enregistrement;
    var res = await client.auth.updateUser({ password: mdp1 });
    btn.disabled = false;
    btn.textContent = libelle;

    if (res.error) { afficher(T.echec, "erreur"); return; }

    await client.auth.signOut();
    form.classList.add("cache");
    afficher(T.change, "succes");
    document.getElementById("suite").classList.remove("cache");
  });
})();
