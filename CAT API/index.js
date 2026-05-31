const boton = document.getElementById("catBoton");
const foto = document.getElementById("gatoFoto");

async function obtenerGato() {
    const api = await fetch("https://api.thecatapi.com/v1/images/search");
    const datos = await api.json();
    foto.src = datos[0].url;
}

boton.addEventListener('click', obtenerGato);

obtenerGato();
