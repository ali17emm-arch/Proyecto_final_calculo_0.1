
const canvasPeriodo = document.getElementById("graficaPeriodo");
const ctxPeriodo = canvasPeriodo.getContext("2d");

let progresoPeriodo = 0;

function dibujarPeriodo() {

    const ancho = canvasPeriodo.clientWidth;
    const alto = canvasPeriodo.clientHeight;

    const escala = window.devicePixelRatio || 1;

    canvasPeriodo.width = ancho * escala;
    canvasPeriodo.height = alto * escala;

    ctxPeriodo.setTransform(escala, 0, 0, escala, 0, 0);

    ctxPeriodo.clearRect(0, 0, ancho, alto);

    const centroY = alto / 2;
    const amplitud = alto * 0.34;
    const margen = 15;
    const anchoOnda = ancho - margen * 2;

    // Líneas de referencia
    ctxPeriodo.strokeStyle = "#dce4ee";
    ctxPeriodo.lineWidth = 1;

    for (let i = -1; i <= 1; i++) {
        const y = centroY - i * amplitud;

        ctxPeriodo.beginPath();
        ctxPeriodo.moveTo(margen, y);
        ctxPeriodo.lineTo(ancho - margen, y);
        ctxPeriodo.stroke();
    }

    // Eje central
    ctxPeriodo.strokeStyle = "#94a3b8";
    ctxPeriodo.setLineDash([5, 5]);

    ctxPeriodo.beginPath();
    ctxPeriodo.moveTo(margen, centroY);
    ctxPeriodo.lineTo(ancho - margen, centroY);
    ctxPeriodo.stroke();

    ctxPeriodo.setLineDash([]);

    // Onda senoidal
    ctxPeriodo.beginPath();

    for (let x = 0; x <= anchoOnda; x++) {

        const angulo = (x / anchoOnda) * Math.PI * 2;

        const y = centroY - Math.sin(angulo) * amplitud;

        if (x === 0) {
            ctxPeriodo.moveTo(margen + x, y);
        } else {
            ctxPeriodo.lineTo(margen + x, y);
        }
    }

    ctxPeriodo.strokeStyle = "#174a8b";
    ctxPeriodo.lineWidth = 3;
    ctxPeriodo.lineJoin = "round";
    ctxPeriodo.stroke();

    // Punto animado
    const posicion = progresoPeriodo * anchoOnda;

    const xPunto = margen + posicion;

    const anguloPunto = progresoPeriodo * Math.PI * 2;

    const yPunto = centroY - Math.sin(anguloPunto) * amplitud;

    // Línea vertical del punto
    ctxPeriodo.beginPath();
    ctxPeriodo.moveTo(xPunto, centroY);
    ctxPeriodo.lineTo(xPunto, yPunto);
    ctxPeriodo.strokeStyle = "#e5a900";
    ctxPeriodo.lineWidth = 2;
    ctxPeriodo.stroke();

    // Punto amarillo
    ctxPeriodo.beginPath();
    ctxPeriodo.arc(xPunto, yPunto, 6, 0, Math.PI * 2);
    ctxPeriodo.fillStyle = "#e5a900";
    ctxPeriodo.fill();

    // Etiquetas
    ctxPeriodo.fillStyle = "#64748b";
    ctxPeriodo.font = "11px Arial";

    ctxPeriodo.fillText("0", margen, alto - 5);
    ctxPeriodo.fillText("0.00170 s", ancho - 70, alto - 5);

    // Reiniciar el ciclo
    progresoPeriodo += 0.0025;

    if (progresoPeriodo >= 1) {
        progresoPeriodo = 0;
    }

    requestAnimationFrame(dibujarPeriodo);
}

dibujarPeriodo();
