const canvas = document.getElementById("meteorCanvas");
const ctx = canvas.getContext("2d");

// ajusta tamanho da tela
function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

// lista de meteoros
let meteoros = [];

// cria meteoro
function criarMeteoro() {
    meteoros.push({
        x: Math.random() * canvas.width,
        y: -10,
        radius: Math.random() * 3 + 2,
        speedX: Math.random() * 2 + 1,
        speedY: Math.random() * 4 + 2
    });
}

// desenha tudo
function desenhar() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    meteoros.forEach((m, i) => {

        // brilho
        const gradient = ctx.createRadialGradient(
            m.x, m.y, 0,
            m.x, m.y, m.radius * 4
        );

        gradient.addColorStop(0, "white");
        gradient.addColorStop(0.3, "rgba(0, 150, 255, 0.8)");
        gradient.addColorStop(1, "rgba(0, 150, 255, 0)");

        ctx.fillStyle = gradient;

        // círculo
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.radius, 0, Math.PI * 2);
        ctx.fill();

        // movimento diagonal
        m.x += m.speedX;
        m.y += m.speedY;

        // remove quando sai da tela
        if (m.y > canvas.height || m.x > canvas.width) {
            meteoros.splice(i, 1);
        }
    });
}

// animação
function animar() {
    desenhar();

    // chance de spawn
    if (Math.random() < 0.15) {
        criarMeteoro();
    }

    requestAnimationFrame(animar);
}

animar();