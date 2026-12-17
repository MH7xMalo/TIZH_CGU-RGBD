// Page « Supprimer mon compte » : logique commune à toutes les langues.
// Les textes affichés viennent de window.T, défini dans chaque page.
(function () {
  var T = window.T || {};
  var client = supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
    auth: { flowType: "implicit", persistSession: false, autoRefreshToken: false }
  });

  var formConnexion = document.getElementById("form-connexion");
  var etapeConfirmation = document.getElementById("etape-confirmation");
  var btnConnexion = document.getElementById("btn-connexion");
  var btnSupprimer = document.getElementById("btn-supprimer");
  var btnAnnuler = document.getElementById("btn-annuler");
  var formOubli = document.getElementById("form-oubli");
  var btnOubli = document.getElementById("btn-oubli");
  var message = document.getElementById("message");

  function afficher(texte, type) {
    message.textContent = texte || "";
    message.className = "message" + (type ? " " + type : "");
  }

  // ---------- Suppression en ligne ----------
  formConnexion.addEventListener("submit", async function (e) {
    e.preventDefault();
    afficher("");
    var libelle = btnConnexion.textContent;
    btnConnexion.disabled = true;
    btnConnexion.textContent = T.connexion;

    var res = await client.auth.signInWithPassword({
      email: document.getElementById("email").value.trim(),
      password: document.getElementById("mdp").value
    });

    btnConnexion.disabled = false;
    btnConnexion.textContent = libelle;

    if (res.error) { afficher(T.identifiants, "erreur"); return; }

    document.getElementById("email-connecte").textContent = res.data.user.email;
    formConnexion.classList.add("cache");
    etapeConfirmation.classList.remove("cache");
  });

  btnAnnuler.addEventListener("click", async function () {
    await client.auth.signOut();
    document.getElementById("mdp").value = "";
    etapeConfirmation.classList.add("cache");
    formConnexion.classList.remove("cache");
    afficher(T.annule);
  });

  btnSupprimer.addEventListener("click", async function () {
    var libelle = btnSupprimer.textContent;
    btnSupprimer.disabled = true;
    btnAnnuler.disabled = true;
    btnSupprimer.textContent = T.enCours;
    afficher("");

    var res = await client.functions.invoke("delete-account");

    if (res.error) {
      btnSupprimer.disabled = false;
      btnAnnuler.disabled = false;
      btnSupprimer.textContent = libelle;
      afficher(T.echec.replace("{email}", CONTACT_EMAIL), "erreur");
      return;
    }

    await client.auth.signOut();
    etapeConfirmation.classList.add("cache");
    afficher(T.supprime, "succes");
  });

  // ---------- Mot de passe oublié ----------
  document.getElementById("lien-oubli").addEventListener("click", function (e) {
    e.preventDefault();
    afficher("");
    document.getElementById("email-oubli").value = document.getElementById("email").value;
    formConnexion.classList.add("cache");
    formOubli.classList.remove("cache");
  });

  document.getElementById("btn-retour").addEventListener("click", function () {
    afficher("");
    formOubli.classList.add("cache");
    formConnexion.classList.remove("cache");
  });

  formOubli.addEventListener("submit", async function (e) {
    e.preventDefault();
    var libelle = btnOubli.textContent;
    btnOubli.disabled = true;
    btnOubli.textContent = T.envoi;

    // le lien de l'e-mail renvoie vers la page « nouveau mot de passe » de la même langue
    var res = await client.auth.resetPasswordForEmail(
      document.getElementById("email-oubli").value.trim(),
      { redirectTo: new URL("nouveau-mot-de-passe.html", window.location.href).href }
    );

    btnOubli.disabled = false;
    btnOubli.textContent = libelle;

    if (res.error) { afficher(T.envoiEchec, "erreur"); return; }
    afficher(T.envoiOk, "succes");
  });
})();
