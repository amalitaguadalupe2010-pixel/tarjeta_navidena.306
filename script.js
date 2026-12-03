const canvas = document.getElementById("navidad");
const ctx = canvas.getContext("2d");

const boton = document.getElementById("abrir");
const mensaje = document.getElementById("mensaje");
const sorpresa = document.getElementById("sorpresa");
const musica = document.getElementById("musica");

let nieve = [];

for (let i = 0; i < 80; i++) {
    nieve.push({
        x: Math.random() * 600,
        y: Math.random() * 400,
        radio: Math.random() * 3 + 1,
        velocidad: Math.random() + 0.5
    });
}

function dibujar() {
    ctx.clearRect(0, 0, 600, 400);

    ctx.fillStyle = "#dff1ff";
    ctx.fillRect(0, 0, 600, 400);

    ctx.fillStyle = "white";
    ctx.beginPath();
    ctx.ellipse(300, 390, 300, 35, 0, 0, Math.PI * 2);
    ctx.fill();

    // Tronco
    ctx.fillStyle = "#ad806d";
    ctx.fillRect(282, 285, 36, 75);

    // Árbol
    ctx.fillStyle = "#a8d8b9";

    ctx.beginPath();
    ctx.moveTo(300, 55);
    ctx.lineTo(195, 215);
    ctx.lineTo(405, 215);
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(300, 125);
    ctx.lineTo(160, 305);
    ctx.lineTo(440, 305);
    ctx.fill();

    // Estrella
    ctx.font = "48px Arial";
    ctx.fillStyle = "#ffcf70";
    ctx.fillText("★", 277, 65);

    // Esferas
    const esferas = [
        [260, 155, "#f5a9c8"],
        [340, 155, "#c5b3ed"],
        [220, 220, "#fff0a8"],
        [300, 205, "#f5a9c8"],
        [380, 220, "#c5b3ed"],
        [260, 260, "#fff0a8"],
        [340, 260, "#f5a9c8"]
    ];

    esferas.forEach(esfera => {
        ctx.beginPath();
        ctx.fillStyle = esfera[2];
        ctx.arc(esfera[0], esfera[1], 9, 0, Math.PI * 2);
        ctx.fill();
    });

    // Regalos
    ctx.fillStyle = "#f5a9c8";
    ctx.fillRect(115, 320, 75, 55);
    ctx.fillStyle = "white";
    ctx.fillRect(147, 320, 12, 55);

    ctx.fillStyle = "#c5b3ed";
    ctx.fillRect(390, 320, 80, 55);
    ctx.fillStyle = "white";
    ctx.fillRect(424, 320, 12, 55);

    // Nieve
    ctx.fillStyle = "white";

    nieve.forEach(copo => {
        ctx.beginPath();
        ctx.arc(copo.x, copo.y, copo.radio, 0, Math.PI * 2);
        ctx.fill();

        copo.y += copo.velocidad;

        if (copo.y > 400) {
            copo.y = 0;
            copo.x = Math.random() * 600;
        }
    });

    requestAnimationFrame(dibujar);
}

dibujar();

// Botón de sorpresa
boton.addEventListener("click", function() {
    mensaje.textContent = "¡Feliz Navidad! 🎄💗";
    sorpresa.style.display = "block";

    musica.play().catch(() => {
        console.log("No se pudo reproducir la música.");
    });
});