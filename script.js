// ===============================
// IDs / USERS (EDITA AQUÍ)
// ===============================
const EPIC_ID = "DonNadie0018";
const STEAM_CODE = "1170842605"; // Código de amigo
const VALORANT_ID = "Don Nadie愛#SHARK";
const DISCORD_USER = "donnadie0018";

// ===============================
// FUNCIÓN GENERAL PARA COPIAR
// ===============================
function copyText(text, message) {
  navigator.clipboard.writeText(text).then(() => {
    showToast(message);
  }).catch(() => {
    alert("No se pudo copiar 😢");
  });
}

// ===============================
// FUNCIONES INDIVIDUALES
// ===============================
function copyEpic() {
  copyText(EPIC_ID, "ID de Epic Games copiado 🎮");
}

function copySteam() {
  copyText(STEAM_CODE, "Código de Steam copiado 🕹️");
}

function copyValorant() {
  copyText(VALORANT_ID, "ID de Valorant copiado 🔫");
}

function copyDiscord() {
  copyText(DISCORD_USER, "Usuario de Discord copiado 💬");
}

// ===============================
// TOAST / NOTIFICACIÓN
// ===============================
function showToast(message) {
  let toast = document.getElementById("toast");

  if (!toast) {
    toast = document.createElement("div");
    toast.id = "toast";
    toast.className = "toast-copy";
    document.body.appendChild(toast);
  }

  toast.innerText = message;
  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 2000);
}
