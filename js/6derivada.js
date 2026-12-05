
const canvasDerivada = document.getElementById("graficaDerivada");
const ctxDerivada = canvasDerivada.getContext("2d");

// Datos matemáticos
const frecuencia = 587.33;
const omega = 2 * Math.PI * frecuencia;
const amplitud = omega;

// Intervalo del eje X (segundos)
const tiempoMin = -0.00425;
const tiempoMax = 0.00425;

// Intervalo del eje Y
const valorMin = -10000;
const valorMax = 8000;

let tiempoAnimacion = 0;

// Configuración visual
function dibujarDerivada() {

    const ancho = canvasDerivada.clientWidth;
    const alto = canvasDerivada.clientHeight;
    const escala = window.devicePixelRatio || 1;

    if (
        canvasDerivada.width !== ancho * escala ||
        canvasDerivada.height !== alto * escala
    ) {
        canvasDerivada.width = ancho * escala;
        canvasDerivada.height = alto * escala;
    }

    ctxDerivada.setTransform(escala, 0, 0, escala, 0, 0);

    ctxDerivada.clearRect(0, 0, ancho, alto);

    // Márgenes
    const izquierda = 65;
    const derecha = 15;
    const superior = 15;
    const inferior = 35;

    const anchoGrafica = ancho - izquierda - derecha;
    const altoGrafica = alto - superior - inferior;

    // Convertir tiempo a posición X
    function posicionX(t) {
        return izquierda +
            ((t - tiempoMin) / (tiempoMax - tiempoMin)) *
            anchoGrafica;
    }

    // Convertir valor a posición Y
    function posicionY(v) {
        return superior +
            ((valorMax - v) / (valorMax - valorMin)) *
            altoGrafica;
    }

    // Fondo blanco
    ctxDerivada.fillStyle = "#ffffff";
    ctxDerivada.fillRect(0, 0, ancho, alto);

    // Cuadrícula secundaria vertical
    ctxDerivada.lineWidth = 0.6;
    ctxDerivada.strokeStyle = "#edf0f3";

    for (let t = tiempoMin; t <= tiempoMax; t += 0.0001) {

        const x = posicionX(t);

        ctxDerivada.beginPath();
        ctxDerivada.moveTo(x, superior);
        ctxDerivada.lineTo(x, alto - inferior);
        ctxDerivada.stroke();
    }

    // Cuadrícula secundaria horizontal
    for (let v = valorMin; v <= valorMax; v += 500) {

        const y = posicionY(v);

        ctxDerivada.beginPath();
        ctxDerivada.moveTo(izquierda, y);
        ctxDerivada.lineTo(ancho - derecha, y);
        ctxDerivada.stroke();
    }

    // Cuadrícula principal vertical
    ctxDerivada.strokeStyle = "#d5d9df";
    ctxDerivada.lineWidth = 1;

    for (let t = -0.004; t <= 0.00401; t += 0.0005) {

        const x = posicionX(t);

        ctxDerivada.beginPath();
        ctxDerivada.moveTo(x, superior);
        ctxDerivada.lineTo(x, alto - inferior);
        ctxDerivada.stroke();
    }

    // Cuadrícula principal horizontal
    for (let v = -10000; v <= 8000; v += 2000) {

        const y = posicionY(v);

        ctxDerivada.beginPath();
        ctxDerivada.moveTo(izquierda, y);
        ctxDerivada.lineTo(ancho - derecha, y);
        ctxDerivada.stroke();
    }

    // Ejes cartesianos
    ctxDerivada.strokeStyle = "#555b64";
    ctxDerivada.lineWidth = 1.5;

    // Eje X
    ctxDerivada.beginPath();
    ctxDerivada.moveTo(izquierda, posicionY(0));
    ctxDerivada.lineTo(ancho - derecha, posicionY(0));
    ctxDerivada.stroke();

    // Eje Y
    ctxDerivada.beginPath();
    ctxDerivada.moveTo(posicionX(0), superior);
    ctxDerivada.lineTo(posicionX(0), alto - inferior);
    ctxDerivada.stroke();

    // Números del eje Y
    ctxDerivada.fillStyle = "#555b64";
    ctxDerivada.font = "11px Arial";
    ctxDerivada.textAlign = "right";

    for (let v = -10000; v <= 8000; v += 2000) {

        ctxDerivada.fillText(
            v.toString(),
            izquierda - 8,
            posicionY(v) + 4
        );
    }

    // Números del eje X
    ctxDerivada.textAlign = "center";

    for (let t = -0.004; t <= 0.00401; t += 0.0005) {

        const etiqueta = Math.abs(t) < 0.000001
            ? "0"
            : t.toFixed(4);

        ctxDerivada.fillText(
            etiqueta,
            posicionX(t),
            alto - 12
        );
    }

    // Función matemática de la primera derivada
    // f'(t) = 1174.66π cos(1174.66πt)

    ctxDerivada.beginPath();

    for (let i = 0; i <= 1500; i++) {

        const t = tiempoMin +
            (i / 1500) * (tiempoMax - tiempoMin);

        const valor = amplitud * Math.cos(omega * t);

        const x = posicionX(t);
        const y = posicionY(valor);

        if (i === 0) {
            ctxDerivada.moveTo(x, y);
        } else {
            ctxDerivada.lineTo(x, y);
        }
    }

    ctxDerivada.strokeStyle = "#3979b8";
    ctxDerivada.lineWidth = 2;
    ctxDerivada.lineJoin = "round";
    ctxDerivada.stroke();

    // Punto animado sobre la curva
    const tiempoActual = tiempoMin +
        tiempoAnimacion * (tiempoMax - tiempoMin);

    const valorActual = amplitud *
        Math.cos(omega * tiempoActual);

    const puntoX = posicionX(tiempoActual);
    const puntoY = posicionY(valorActual);

    // Línea vertical del punto
    ctxDerivada.beginPath();
    ctxDerivada.moveTo(puntoX, posicionY(0));
    ctxDerivada.lineTo(puntoX, puntoY);

    ctxDerivada.strokeStyle = "#e5a900";
    ctxDerivada.lineWidth = 1.5;
    ctxDerivada.setLineDash([4, 4]);
    ctxDerivada.stroke();
    ctxDerivada.setLineDash([]);

    // Punto dorado
    ctxDerivada.beginPath();
    ctxDerivada.arc(puntoX, puntoY, 5, 0, Math.PI * 2);
    ctxDerivada.fillStyle = "#e5a900";
    ctxDerivada.fill();

    // Animación continua
    tiempoAnimacion += 0.0015;

    if (tiempoAnimacion >= 1) {
        tiempoAnimacion = 0;
    }

    requestAnimationFrame(dibujarDerivada);
}

// Iniciar gráfica
dibujarDerivada();
