// garante que o JS carregou
console.log("cadastro.js carregado");

// função principal
function cadastrar() {
    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const senha = document.getElementById("senha").value.trim();

    // validação básica
    if (!email || !senha) {
        mostrarMensagem("Preencha email e senha", "erro");
        return;
    }

    fetch("http://localhost:8080/usuarios", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            nome: nome,
            email: email,
            senha: senha
        })
    })
    .then(response => response.text())
    .then(data => {

        console.log("Resposta do servidor:", data);

        // email duplicado
        if (data.includes("Email já cadastrado")) {
            mostrarMensagem("Email já cadastrado", "erro");
            return;
        }

        // sucesso
        mostrarMensagem("Cadastro realizado com sucesso 🚀", "sucesso");

        setTimeout(() => {
            window.location.href = "index.html"; // ou login.html
        }, 1500);
    })
    .catch(error => {
        console.error("Erro:", error);
        mostrarMensagem("Erro ao conectar com servidor", "erro");
    });
}

// função de mensagem estilosa
function mostrarMensagem(texto, tipo) {
    const msg = document.getElementById("mensagem");

    if (!msg) {
        console.error("Elemento #mensagem não encontrado");
        return;
    }

    // limpa tudo antes
    msg.className = "";
    msg.innerText = texto;

    // adiciona estilo
    msg.classList.add(tipo);

    // remove depois
    setTimeout(() => {
        msg.className = "";
        msg.innerText = "";
    }, 3000);
}
function irlogin() {
  window.location.href = "index.html";
  }