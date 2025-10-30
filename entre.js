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

/* ---------- Configuración ---------- */
const valoresPorImagen = {
  "1.png": 2,
  "2.png": 3,
  "3.png": 4,
  "4.png": 5,
  "5.png": 6,
  "6.png": 7
};

const imagenes = Object.keys(valoresPorImagen);
let val1 = 0, val2 = 0, respuestaCorrecta = null;
let aciertos = 0;
let tiempo = 30;
let temporizador = null;
let started = false;
let bloqueoSeleccion = false;

/* elige dos índices distintos */
function elegirDosIndices(n) {
  const i1 = Math.floor(Math.random() * n);
  let i2 = Math.floor(Math.random() * n);
  while (i2 === i1) i2 = Math.floor(Math.random() * n);
  return [i1, i2];
}

/* ---------- NUEVA FUNCIÓN DE MENSAJE (formato unificado) ---------- */
function mostrarMensajeGlobal(texto, tipo = "info", duracion = 2500) {
  const mensaje = document.createElement("div");
  mensaje.textContent = texto;

  if (tipo === "error") {
    mensaje.classList.add("mensaje-error");
  } else if (tipo === "victoria") {
    mensaje.classList.add("mensaje-exito");
  } else {
    mensaje.classList.add("mensaje-info");
  }

  document.body.appendChild(mensaje);
  setTimeout(() => mensaje.remove(), duracion);
}

/* generar problema */
function generarProblema() {
  document.getElementById("ganaste").innerText = "";
  bloqueoSeleccion = false;

  const [i1, i2] = elegirDosIndices(imagenes.length);
  let img1 = imagenes[i1];
  let img2 = imagenes[i2];

  val1 = valoresPorImagen[img1];
  val2 = valoresPorImagen[img2];

  const op = document.querySelector("input[name='operacion']:checked").value;

  if (op === "-" && val1 < val2) {
    [img1, img2] = [img2, img1];
    [val1, val2] = [val2, val1];
  }

  document.getElementById("img1").src = img1;
  document.getElementById("img2").src = img2;
  document.getElementById("operador").innerText = op === "*" ? "×" : op;

  if (op === "+") respuestaCorrecta = val1 + val2;
  else if (op === "-") respuestaCorrecta = val1 - val2;
  else if (op === "*") respuestaCorrecta = val1 * val2;

  generarOpciones();
}

/* crear 3 opciones (1 correcta + 2 distractores realistas) */
function generarOpciones() {
  const opcionesDiv = document.getElementById("opciones");
  opcionesDiv.innerHTML = "";

  let opciones = [respuestaCorrecta];
  while (opciones.length < 3) {
    const diff = Math.floor(Math.random() * 7) - 3;
    const valor = respuestaCorrecta + (diff === 0 ? 1 : diff);
    if (valor >= 0 && !opciones.includes(valor)) opciones.push(valor);
  }
  opciones.sort(() => Math.random() - 0.5);

  opciones.forEach(op => {
    const div = document.createElement("div");
    div.className = "opcion";
    div.innerText = op;
    div.tabIndex = 0;
    div.onclick = () => verificar(op);
    div.onkeydown = (e) => { if (e.key === "Enter") verificar(op); };
    opcionesDiv.appendChild(div);
  });
}

/* verificar respuesta */
function verificar(opcionSeleccionada) {
  if (!started) {
    mostrarMensajeGlobal("Pulsa Iniciar primero.", "error");
    return;
  }
  if (bloqueoSeleccion) return;
  bloqueoSeleccion = true;

  if (Number(opcionSeleccionada) === Number(respuestaCorrecta)) {
    aciertos++;
    document.getElementById("aciertos").innerText = aciertos;
    mostrarMensajeGlobal("¡Correcto! ");

    if (aciertos >= 3) {
      clearInterval(temporizador);
      started = false;
      bloqueoSeleccion = false;

      mostrarMensajeGlobal("¡Lo lograste! Juego completado ", "victoria", 2500);
      return;
    }

    setTimeout(() => generarProblema(), 700);
  } else {
    mostrarMensajeGlobal("¡Ups! Intenta otra vez.", "error", 1200);
    setTimeout(() => { bloqueoSeleccion = false; }, 350);
  }
}

/* temporizador */
function iniciarTemporizador() {
  clearInterval(temporizador);
  tiempo = 30;
  document.getElementById("tiempo").innerText = tiempo;
  temporizador = setInterval(() => {
    tiempo--;
    document.getElementById("tiempo").innerText = tiempo;
    if (tiempo <= 0) {
      clearInterval(temporizador);
      started = false;
      mostrarMensajeGlobal("¡Tiempo agotado! ", "error", 2000);
    }
  }, 1000);
}

/* botón iniciar */
document.getElementById("calcular").addEventListener("click", () => {
  if (!started) {
    started = true;
    aciertos = 0;
    document.getElementById("aciertos").innerText = aciertos;
    iniciarTemporizador();
    generarProblema();
  } else {
    aciertos = 0;
    document.getElementById("aciertos").innerText = aciertos;
    tiempo = 30;
    document.getElementById("tiempo").innerText = tiempo;
    generarProblema();
  }
});

/* actualizar operador cuando cambie el nivel */
document.querySelectorAll("input[name='operacion']").forEach(r => {
  r.addEventListener("change", () => {
    const op = document.querySelector("input[name='operacion']:checked").value;
    document.getElementById("operador").innerText = op === "*" ? "×" : op;
    if (started) generarProblema();
  });
});
