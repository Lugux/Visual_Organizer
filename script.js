const inicio = document.getElementById("inicio");
const mapa = document.getElementById("mapa");

const botonCrearMapa = document.getElementById("crearMapa");

botonCrearMapa.addEventListener("click", () => {
    inicio.style.display = "none";
    mapa.style.display = "block";
});