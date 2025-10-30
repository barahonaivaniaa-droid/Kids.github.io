document.addEventListener("DOMContentLoaded", () => {
  const track = document.querySelector(".carrusel-track");
  const items = document.querySelectorAll(".carrusel-item");
  items.forEach(item => {
    const clone = item.cloneNode(true);
    track.appendChild(clone);
  });
  const animationDurationInSeconds = 60;
  track.style.animation = `scroll-carrusel ${animationDurationInSeconds}s linear infinite`;
  track.addEventListener("mouseleave", () => {
    track.style.animationPlayState = "running";
  });
});

const pokemones = [
  { nombre: "Ivysaur", imagen: "poke1.jpg" },
  { nombre: "Charmander", imagen: "poke2.jpg" },
  { nombre: "Pikachu", imagen: "poke3.jpg" },
  { nombre: "Cubone", imagen: "poke4.jpg" },
  { nombre: "Bellossom", imagen: "poke5.jpg" },
  { nombre: "Ninetales", imagen: "poke6.jpg" }
];

let indice = 0;
let aciertos = 0;
let tiempo = 30;
let intervalo;

const img = document.getElementById("pokemon-img");
const nombre = document.getElementById("pokemon-nombre");
const opcionesDiv = document.getElementById("opciones");
const tiempoSpan = document.getElementById("tiempo");
const aciertosSpan = document.getElementById("aciertos");
const mensaje = document.getElementById("mensaje");

/* ====== NUEVA FUNCIÓN DE MENSAJES FLOTANTES ====== */
function mostrarMensajeGlobal(texto, tipo = "info", duracion = 2500) {
  const msg = document.createElement("div");
  msg.textContent = texto;

  if (tipo === "error") msg.classList.add("mensaje-error");
  else if (tipo === "victoria") msg.classList.add("mensaje-exito");
  else msg.classList.add("mensaje-info");

  document.body.appendChild(msg);
  setTimeout(() => msg.remove(), duracion);
}

function contarVocales(palabra) {
  const vocales = palabra.match(/[aeiouáéíóú]/gi);
  return vocales ? vocales.length : 0;
}

function mostrarPokemon() {
  if (indice >= pokemones.length) {
    finalizarJuego(false);
    return;
  }

  const poke = pokemones[indice];
  img.src = poke.imagen;
  nombre.textContent = poke.nombre;
  mensaje.textContent = "";

  const cantidad = contarVocales(poke.nombre);
  generarOpciones(cantidad);
}

function generarOpciones(correcta) {
  opcionesDiv.innerHTML = "";
  const opciones = new Set([correcta]);
  while (opciones.size < 3) {
    opciones.add(Math.floor(Math.random() * 6) + 1);
  }
  Array.from(opciones)
    .sort(() => Math.random() - 0.5)
    .forEach(num => {
      const btn = document.createElement("button");
      btn.textContent = num;
      btn.onclick = () => verificarRespuesta(num, correcta);
      opcionesDiv.appendChild(btn);
    });
}

function verificarRespuesta(seleccion, correcta) {
  if (seleccion === correcta) {
    aciertos++;
    aciertosSpan.textContent = aciertos;
    mostrarMensajeGlobal("¡Correcto! ", "info");
  } else {
    tiempo -= 5;
    if (tiempo < 0) tiempo = 0;
    mostrarMensajeGlobal("Incorrecto, -5s ⏱️", "error", 1500);
  }

  if (aciertos === 3) {
    finalizarJuego(true);
  } else {
    indice++;
    setTimeout(mostrarPokemon, 800);
  }
}

function iniciarTemporizador() {
  intervalo = setInterval(() => {
    tiempo--;
    tiempoSpan.textContent = tiempo;
    if (tiempo <= 0) {
      finalizarJuego(false);
    }
  }, 1000);
}

const btnReiniciar = document.getElementById("btnReiniciar");

function finalizarJuego(ganado) {
  clearInterval(intervalo);
  opcionesDiv.innerHTML = "";
  if (ganado) {
    mostrarMensajeGlobal("¡Felicidades! Adivinaste 3 Pokémon.", "victoria", 3000);
  } else {
    mostrarMensajeGlobal("Se acabó el tiempo", "error", 2500);
  }
  btnReiniciar.style.display = "inline-block";
}

function reiniciarJuego() {
  clearInterval(intervalo);
  indice = 0;
  aciertos = 0;
  tiempo = 30;
  aciertosSpan.textContent = aciertos;
  tiempoSpan.textContent = tiempo;
  mensaje.textContent = "";
  btnReiniciar.style.display = "none";
  mostrarPokemon();
  iniciarTemporizador();
}

btnReiniciar.addEventListener("click", reiniciarJuego);

// Inicia el juego
mostrarPokemon();
iniciarTemporizador();
