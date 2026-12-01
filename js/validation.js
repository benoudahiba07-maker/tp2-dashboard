function verifier(champ, message) {
  document.querySelector(`#err-${champ.id}`).textContent = message;
  champ.setAttribute("aria-invalid", message ? "true" : "false");
  return message === "";
}

const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const get = (id) => document.querySelector("#" + id);

function testerNom() {
  const c = get("nom");
  return verifier(c, c.value.trim().length >= 2 ? "" : "Le nom doit contenir au moins 2 caractères");
}
function testerEmail() {
  const c = get("email");
  return verifier(c, regexEmail.test(c.value) ? "" : "Adresse e-mail invalide");
}
function testerMdp() {
  const c = get("mdp");
  const ok = c.value.length >= 8 && /\d/.test(c.value);
  return verifier(c, ok ? "" : "8 caractères minimum, dont un chiffre");
}
function testerConfirmation() {
  const c = get("confirmation");
  return verifier(c, c.value === get("mdp").value ? "" : "Les mots de passe ne correspondent pas");
}

function brancher(selecteur, tests) {
  const form = document.querySelector(selecteur);
  if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const resultats = tests.map((t) => t());
    if (resultats.every(Boolean)) window.location.href = "dashboard.html";
  });
}

brancher("#connexion", [testerEmail, testerMdp]);
brancher("#inscription", [testerNom, testerEmail, testerMdp, testerConfirmation]);