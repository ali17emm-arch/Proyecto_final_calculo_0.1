
const canvasAceleracion = document.getElementById("graficaAceleracion");
const ctxAceleracion = canvasAceleracion.getContext("2d");

// VALORES DE LA FUNCIÓN
const frecuenciaA = 587.33;
const omegaA = 2 * Math.PI * frecuenciaA;
const amplitudA = omegaA * omegaA;

// ESCALA DE LA GRÁFICA
const tiempoMinA = -0.004;
const tiempoMaxA = 0.004;
const escalaYA = 15000000;

// ANIMACIÓN
let desplazamientoA = 0;

// AJUSTAR TAMAÑO DEL CANVAS
function ajustarGraficaAceleracion() {

    const ancho = canvasAceleracion.clientWidth;
    const alto = canvasAceleracion.clientHeight;
    const dpr = window.devicePixelRatio || 1;

    canvasAceleracion.width = ancho * dpr;
    canvasAceleracion.height = alto * dpr;

    ctxAceleracion.setTransform(dpr, 0, 0, dpr, 0, 0);

}

// CONVERTIR TIEMPO A POSICIÓN X
function posicionXA(t, margen, ancho) {

    return margen + 
        ((t - tiempoMinA) / (tiempoMaxA - tiempoMinA)) * ancho;

}

// CONVERTIR ACELERACIÓN A POSICIÓN Y
function posicionYA(valor, margen, alto) {

    return margen + 
        (1 - (valor + escalaYA) / (2 * escalaYA)) * alto;

}

// DIBUJAR GRÁFICA
function dibujarAceleracion() {

    const ancho = canvasAceleracion.clientWidth;
    const alto = canvasAceleracion.clientHeight;

    if (!ancho || !alto) return;

    const margen = {
        izquierda: 58,
        derecha: 12,
        arriba: 18,
        abajo: 35
    };

    const graficaAncho = ancho - margen.izquierda - margen.derecha;
    const graficaAlto = alto - margen.arriba - margen.abajo;

    ctxAceleracion.clearRect(0, 0, ancho, alto);

    // FONDO
    ctxAceleracion.fillStyle = "#ffffff";
    ctxAceleracion.fillRect(0, 0, ancho, alto);

    // CUADRÍCULA VERTICAL
    ctxAceleracion.strokeStyle = "#dddddd";
    ctxAceleracion.lineWidth = 0.8;

    for (let i = 0; i <= 8; i++) {

        const x = margen.izquierda + graficaAncho * i / 8;

        ctxAceleracion.beginPath();
        ctxAceleracion.moveTo(x, margen.arriba);
        ctxAceleracion.lineTo(x, alto - margen.abajo);
        ctxAceleracion.stroke();

    }

    // CUADRÍCULA HORIZONTAL
    for (let i = 0; i <= 6; i++) {

        const y = margen.arriba + graficaAlto * i / 6;

        ctxAceleracion.beginPath();
        ctxAceleracion.moveTo(margen.izquierda, y);
        ctxAceleracion.lineTo(ancho - margen.derecha, y);
        ctxAceleracion.stroke();

    }

    // EJES PRINCIPALES
    ctxAceleracion.strokeStyle = "#555555";
    ctxAceleracion.lineWidth = 1.2;

    const ejeX = posicionYA(0, margen.arriba, graficaAlto);
    const ejeY = posicionXA(0, margen.izquierda, graficaAncho);

    ctxAceleracion.beginPath();
    ctxAceleracion.moveTo(margen.izquierda, ejeX);
    ctxAceleracion.lineTo(ancho - margen.derecha, ejeX);
    ctxAceleracion.stroke();

    ctxAceleracion.beginPath();
    ctxAceleracion.moveTo(ejeY, margen.arriba);
    ctxAceleracion.lineTo(ejeY, alto - margen.abajo);
    ctxAceleracion.stroke();

    // ETIQUETAS DE LOS EJES
    ctxAceleracion.fillStyle = "#444444";
    ctxAceleracion.font = "10px Arial";

    ctxAceleracion.textAlign = "center";

    for (let i = 0; i <= 8; i++) {

        const tiempo = tiempoMinA +
            (tiempoMaxA - tiempoMinA) * i / 8;

        const x = margen.izquierda + graficaAncho * i / 8;

        ctxAceleracion.fillText(
            tiempo.toFixed(4),
            x,
            alto - 12
        );

    }

    // VALORES DEL EJE Y
    ctxAceleracion.textAlign = "right";

    for (let i = 0; i <= 6; i++) {

        const valor = escalaYA - (2 * escalaYA * i / 6);
        const y = margen.arriba + graficaAlto * i / 6;

        const etiqueta = (valor / 1000000).toFixed(1) + "M";

        ctxAceleracion.fillText(
            etiqueta,
            margen.izquierda - 7,
            y + 3
        );

    }

    // DIBUJAR SEGUNDA DERIVADA
    ctxAceleracion.beginPath();

    ctxAceleracion.strokeStyle = "#8876d1";
    ctxAceleracion.lineWidth = 2;
    ctxAceleracion.lineJoin = "round";

    for (let px = 0; px <= graficaAncho; px++) {

        const tiempo = tiempoMinA +
            (px / graficaAncho) *
            (tiempoMaxA - tiempoMinA);

        const aceleracion = -amplitudA *
            Math.sin(omegaA * tiempo + desplazamientoA);

        const x = margen.izquierda + px;

        const y = posicionYA(
            aceleracion,
            margen.arriba,
            graficaAlto
        );

        if (px === 0) {
            ctxAceleracion.moveTo(x, y);
        } else {
            ctxAceleracion.lineTo(x, y);
        }

    }

    ctxAceleracion.stroke();

    // ACTUALIZAR MOVIMIENTO
    desplazamientoA += 0.008;

    if (desplazamientoA > Math.PI * 2) {
        desplazamientoA = 0;
    }

    requestAnimationFrame(dibujarAceleracion);

}

// INICIAR
ajustarGraficaAceleracion();

dibujarAceleracion();

// REDIMENSIONAR AUTOMÁTICAMENTE
window.addEventListener("resize", ajustarGraficaAceleracion);
