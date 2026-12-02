const inicio = document.getElementById("inicio");
const mapa = document.getElementById("mapa");

const botonCrearMapa = document.getElementById("crearMapa");

const camara = {x : 0, y : 0, zoom : 1};

const posicionTexto = document.getElementById("posicionTexto");

const teclas = {};

const grid = document.getElementById("grid");

botonCrearMapa.addEventListener("click", () => {
    inicio.style.display = "none";
    mapa.style.display = "block";
});

function actualizarPosicionTexto() {
    posicionTexto.textContent = `X:${camara.x}  Y:${camara.y}  Zoom: ${Math.round(camara.zoom * 100)}%`;
}

actualizarPosicionTexto();

document.addEventListener("keydown", (event) => {
    teclas[event.key] = true;
});

document.addEventListener("keyup", (event) => {
    teclas[event.key] = false;
});

function actualizarCamara() {

    const velocidad = 10 / camara.zoom;

    if (teclas["d"] || teclas["ArrowRight"]) {
        camara.x = Math.round(camara.x + velocidad);
    }

    if (teclas["a"] || teclas["ArrowLeft"]) {
        camara.x = Math.round(camara.x - velocidad);
    }

    if (teclas["w"] || teclas["ArrowUp"]) {
        camara.y = Math.round(camara.y + velocidad);
    }

    if (teclas["s"] || teclas["ArrowDown"]) {
        camara.y = Math.round(camara.y - velocidad);
    }

    actualizarPosicionTexto();
    render();

    requestAnimationFrame(actualizarCamara);
}

actualizarCamara();

document.addEventListener("wheel", (event) => {
    const zoomFactor = 0.1;
    const zoomMin = 0.1;
    const zoomMax = 5;

    if (event.deltaY < 0) {
        camara.zoom = Math.min(camara.zoom + zoomFactor, zoomMax);
    }

    if (event.deltaY > 0) {
        camara.zoom = Math.max(camara.zoom - zoomFactor, zoomMin);
    }
    actualizarPosicionTexto();

});

function render() {
    const origenX = window.innerWidth / 2;
    const origenY = window.innerHeight / 2;

    grid.style.backgroundPosition = `${origenX - camara.x * camara.zoom}px ${origenY + camara.y * camara.zoom}px`;
    grid.style.backgroundSize = `${50 * camara.zoom}px ${50 * camara.zoom}px`;
}