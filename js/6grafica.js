
const canvas = document.getElementById("graficaSonido");
const ctx = canvas.getContext("2d");

// Parámetros de la función
const A = 1;
const frecuencia = 587.33;
const fase = 0;

const omega = 2 * Math.PI * frecuencia;

// Tiempo que se representa en pantalla
const tiempoVisible = 0.008;

// Animación
let desplazamiento = 0;

function ajustarCanvas() {
    const dpr = window.devicePixelRatio || 1;

    canvas.width = canvas.clientWidth * dpr;
    canvas.height = canvas.clientHeight * dpr;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function dibujarGrafica() {

    const ancho = canvas.clientWidth;
    const alto = canvas.clientHeight;

    const margenIzquierdo = 42;
    const margenDerecho = 15;
    const margenSuperior = 20;
    const margenInferior = 30;

    const anchoGrafica = ancho - margenIzquierdo - margenDerecho;
    const altoGrafica = alto - margenSuperior - margenInferior;

    const centroY = margenSuperior + altoGrafica / 2;
    const escalaY = altoGrafica * 0.42;

    ctx.clearRect(0, 0, ancho, alto);

    // Fondo
    ctx.fillStyle = "#fbfdff";
    ctx.fillRect(0, 0, ancho, alto);

    // Cuadrícula vertical y horizontal
    ctx.strokeStyle = "#dfe7f0";
    ctx.lineWidth = 1;

    for (let i = 0; i <= 8; i++) {
        const x = margenIzquierdo + (anchoGrafica / 8) * i;

        ctx.beginPath();
        ctx.moveTo(x, margenSuperior);
        ctx.lineTo(x, alto - margenInferior);
        ctx.stroke();
    }

    for (let i = 0; i <= 4; i++) {
        const y = margenSuperior + (altoGrafica / 4) * i;

        ctx.beginPath();
        ctx.moveTo(margenIzquierdo, y);
        ctx.lineTo(ancho - margenDerecho, y);
        ctx.stroke();
    }

    // Ejes
    ctx.strokeStyle = "#53677c";
    ctx.lineWidth = 1.5;

    ctx.beginPath();
    ctx.moveTo(margenIzquierdo, centroY);
    ctx.lineTo(ancho - margenDerecho, centroY);
    ctx.stroke();

    // Etiquetas de amplitud
    ctx.fillStyle = "#174a8b";
    ctx.font = "12px Arial";
    ctx.textAlign = "right";

    ctx.fillText("1", margenIzquierdo - 10, centroY - escalaY + 4);
    ctx.fillText("0", margenIzquierdo - 10, centroY + 4);
    ctx.fillText("-1", margenIzquierdo - 10, centroY + escalaY + 4);

    // Etiquetas de tiempo
    ctx.textAlign = "center";
    ctx.fillStyle = "#53677c";

    for (let i = 0; i <= 8; i += 2) {
        const x = margenIzquierdo + (anchoGrafica / 8) * i;
        const tiempo = (tiempoVisible / 8) * i;

        ctx.fillText(
            (tiempo * 1000).toFixed(1),
            x,
            alto - 10
        );
    }

    // Título de eje
    ctx.fillText(
        "Tiempo (ms)",
        margenIzquierdo + anchoGrafica / 2,
        alto - 0
    );

    // Línea de amplitud máxima y mínima
    ctx.setLineDash([5, 5]);
    ctx.strokeStyle = "#e5a900";
    ctx.lineWidth = 1.5;

    [centroY - escalaY, centroY + escalaY].forEach(y => {
        ctx.beginPath();
        ctx.moveTo(margenIzquierdo, y);
        ctx.lineTo(ancho - margenDerecho, y);
        ctx.stroke();
    });

    ctx.setLineDash([]);

    // Dibujar onda senoidal
    ctx.beginPath();
    ctx.lineWidth = 3;
    ctx.strokeStyle = "#174a8b";

    for (let x = 0; x <= anchoGrafica; x++) {

        const tiempo =
            (x / anchoGrafica) * tiempoVisible + desplazamiento;

        const valor =
            A * Math.sin(omega * tiempo + fase);

        const y = centroY - valor * escalaY;
        const posicionX = margenIzquierdo + x;

        if (x === 0) {
            ctx.moveTo(posicionX, y);
        } else {
            ctx.lineTo(posicionX, y);
        }
    }

    ctx.stroke();

    // Movimiento continuo
    desplazamiento += 0.000004;

    if (desplazamiento >= tiempoVisible) {
        desplazamiento = 0;
    }

    requestAnimationFrame(dibujarGrafica);
}

// Iniciar
ajustarCanvas();
dibujarGrafica();

window.addEventListener("resize", ajustarCanvas);
