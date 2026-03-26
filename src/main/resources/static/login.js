// 🔥 FUNÇÃO GLOBAL (fora de tudo)
function mostrarMensagem(texto, tipo) {
    const msg = document.getElementById("mensagem");

    if (!msg) return;

    msg.className = ""; // limpa classes
    msg.innerText = texto;

    if (tipo === "sucesso") {
        msg.classList.add("sucesso");
    } else {
        msg.classList.add("erro");
    }

    setTimeout(() => {
        msg.className = "";
        msg.innerText = "";
    }, 3000);
}


// 🚀 LOGIN
window.addEventListener("DOMContentLoaded", () => {

    window.login = function () {

        const email = document.getElementById("email").value.trim();
        const senha = document.getElementById("senha").value.trim();

        // 🚨 validação
        if (!email || !senha) {
            mostrarMensagem("Preencha todos os campos", "erro");
            return;
        }

        fetch("http://localhost:8080/usuarios/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ email, senha })
        })
        .then(res => res.text())
        .then(data => {

            console.log("RESPOSTA:", data);

            if (data === "Login realizado") {

               localStorage.setItem("logado", "true");
               localStorage.setItem("usuario", email);

                mostrarMensagem("Login realizado com sucesso 🚀", "sucesso");

                setTimeout(() => {
                    window.location.href = "dashboard.html";
                }, 2000);

            } else {
                mostrarMensagem(data, "erro");
            }

        })
        .catch(() => {
            mostrarMensagem("Erro ao conectar com servidor", "erro");
        });

    };

});

function ircadastro() {
  window.location.href = "cadastro.html";
  }