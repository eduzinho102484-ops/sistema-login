// 🔒 PROTEÇÃO DE ROTA
if (localStorage.getItem("logado") !== "true") {
    window.location.href = "index.html";
}

// 👤 MOSTRA USUÁRIO
const email = localStorage.getItem("usuario");
document.getElementById("user").innerText = email;

// 🚪 LOGOUT
function logout() {
    localStorage.removeItem("logado");
    localStorage.removeItem("usuario");

    window.location.href = "index.html";
}