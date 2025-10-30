let cat = document.querySelectorAll('.car-img');

let cata = document.getElementById('amplear');
let ampliaimg = document.getElementById('img-amplia');

cat.forEach(img => {
    img.addEventListener('click', () => {
        cata.style.display = 'flex'; 
        ampliaimg.src = img.src;     
    });
});

cata.addEventListener('click', () => {
    cata.style.display = 'none';
});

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

document.addEventListener("DOMContentLoaded", () => {
    const zonaJuego = document.getElementById("zona-juego");
    const botones = document.querySelectorAll(".btn-juego");

    if (botones.length === 0) return; 

    botones.forEach(boton => {
        boton.addEventListener("click", () => {
            const juego = boton.dataset.juego;
            cargarJuego(juego);
        });
    });

    function cargarJuego(nombre) {
        zonaJuego.innerHTML = ""; 

        if (nombre === "memoria") {
            zonaJuego.innerHTML = `
                <h1 class="title1">Encuentra las parejas de Pokémon</h1>
                <div class="tablero" id="tablero"></div>
            `;
            iniciarJuegoMemoria();
        }

        else if (nombre === "adivinanza") {
            zonaJuego.innerHTML = `
                <h1 class="title1">Rompecabezas Pokémon</h1>
                <p style="text-align:center; font-size:18px;">Elige un personaje para comenzar:</p>
                <div class="selector-rompecabezas">
                    <img src="ash.jpg" alt="Ash" class="opcion-rompecabezas" data-img="ash.jpg">
                    <img src="goh.jpg" alt="Goh" class="opcion-rompecabezas" data-img="goh.jpg">
                    <img src="dowh.jpg" alt="Dawn" class="opcion-rompecabezas" data-img="dowh.jpg">
                </div>
                <div id="contenedor-rompecabezas"></div>
            `;

            const opciones = document.querySelectorAll(".opcion-rompecabezas");
            opciones.forEach(op => {
                op.addEventListener("click", () => iniciarRompecabezas(op.dataset.img));
            });

            function iniciarRompecabezas(imagen) {
                const contenedor = document.getElementById("contenedor-rompecabezas");
                contenedor.innerHTML = ""; 
                const piezas = [];

                for (let i = 0; i < 9; i++) {
                    const pieza = document.createElement("div");
                    pieza.classList.add("pieza");
                    pieza.draggable = true;
                    pieza.dataset.index = i;
                    pieza.style.backgroundImage = `url(${imagen})`;
                    pieza.style.backgroundSize = "300px 300px";
                    const x = (i % 3) * -100;
                    const y = Math.floor(i / 3) * -100;
                    pieza.style.backgroundPosition = `${x}px ${y}px`;
                    piezas.push(pieza);
                }

                piezas.sort(() => Math.random() - 0.5);
                piezas.forEach(p => contenedor.appendChild(p));

                let piezaSeleccionada = null;

                piezas.forEach(pieza => {
                    pieza.addEventListener("dragstart", () => piezaSeleccionada = pieza);
                    pieza.addEventListener("dragover", e => e.preventDefault());
                    pieza.addEventListener("drop", () => {
                        if (pieza === piezaSeleccionada) return;
                        const temp = document.createElement("div");
                        pieza.before(temp);
                        piezaSeleccionada.before(pieza);
                        temp.replaceWith(piezaSeleccionada);
                        verificarVictoria();
                    });
                });

                function verificarVictoria() {
                    const actuales = Array.from(contenedor.children);
                    const correcto = actuales.every((p, i) => Number(p.dataset.index) === i);
                    if (correcto) {
                        setTimeout(() => {
                            const mensaje = document.createElement("div");
                            mensaje.textContent = "¡Lo lograste! Rompecabezas completo ";
                            mensaje.classList.add("mensaje-exito");
                            document.body.appendChild(mensaje);
                            setTimeout(() => mensaje.remove(), 2500);
                        }, 300);
                    }
                }
            }
        }

        else if (nombre === "rapidez") {
            const zona = document.getElementById("zona-juego");

            const pokes = [
                { name: "Ivysaur", img: "poke1.jpg" },
                { name: "Charmander", img: "poke2.jpg" },
                { name: "Pikachu", img: "poke3.jpg" },
                { name: "Cubone", img: "poke4.jpg" },
                { name: "Bellossom", img: "poke5.jpg" }
            ];

            function cargarJuego() {
                const objetivo = pokes[Math.floor(Math.random() * pokes.length)];
                const distractores = [];
                while (distractores.length < 3) {
                    const r = Math.floor(Math.random() * pokes.length);
                    const candidato = pokes[r];
                    if (candidato.img !== objetivo.img && !distractores.includes(candidato)) {
                        distractores.push(candidato);
                    }
                }

                const opciones = [objetivo, ...distractores].sort(() => Math.random() - 0.5);

                zona.innerHTML = `
                    <h1 class="title1">¡Adivina rápido la silueta!</h1>
                    <div id="temporizador">⏱️ 10</div>

                    <div class="silueta-opcion">
                        <img src="${objetivo.img}" alt="Silueta" class="silueta">
                    </div>

                    <div class="galeria-opciones" id="galeria-opciones"></div>
                    <div class="info-result" id="info-result"></div>
                    <div>
                        <button id="btn-repetir">Jugar otra vez</button>
                    </div>
                `;

                const galeria = document.getElementById("galeria-opciones");
                const info = document.getElementById("info-result");
                const temporizador = document.getElementById("temporizador");
                let tiempo = 10;
                let juegoTerminado = false;

                const cuenta = setInterval(() => {
                    tiempo--;
                    temporizador.textContent = `⏱️ ${tiempo}`;
                    if (tiempo <= 0) {
                        clearInterval(cuenta);
                        if (!juegoTerminado) {
                            info.textContent = `⏰ ¡Tiempo agotado! Era ${objetivo.name}`;
                            info.classList.add("incorrecto");
                            juegoTerminado = true;
                        }
                    }
                }, 1000);

                opciones.forEach(op => {
                    const img = document.createElement("img");
                    img.src = op.img;
                    img.alt = op.name;
                    img.dataset.name = op.name;
                    img.classList.add("poke-opcion");
                    img.addEventListener("click", () => {
                        if (juegoTerminado) return;

                        clearInterval(cuenta);
                        juegoTerminado = true;

                        if (op.img === objetivo.img) {
                            img.classList.add("correcto");
                            info.textContent = `✅ ¡Correcto! Era ${op.name}`;
                            info.classList.add("correcto");


                        } else {
                            img.classList.add("incorrecto");
                            info.textContent = `❌ Ups... era ${objetivo.name}`;
                            info.classList.add("incorrecto");
                            const correcta = Array.from(galeria.children).find(i => i.dataset.name === objetivo.name);
                            if (correcta) correcta.classList.add("correcto");
                        }
                    });
                    galeria.appendChild(img);
                });

                document.getElementById("btn-repetir").addEventListener("click", () => {
                    clearInterval(cuenta);
                    cargarJuego();
                });
            }

            cargarJuego();
        }
    }

    function iniciarJuegoMemoria() {
        const tablero = document.getElementById("tablero");

        const pokemones = [
            "poke1.jpg",
            "poke2.jpg",
            "poke3.jpg",
            "poke4.jpg",
            "poke5.jpg",
            "poke6.jpg"
        ];

        const cartas = [...pokemones, ...pokemones].sort(() => 0.5 - Math.random());
        let primeraCarta = null;
        let segundaCarta = null;
        let bloqueo = false;
        let parejasEncontradas = 0;

        cartas.forEach((pokemon) => {
            const carta = document.createElement("div");
            carta.classList.add("carta");
            carta.innerHTML = `
                <div class="carta-inner">
                    <div class="carta-front">
                        <img src="${pokemon}" alt="Pokémon">
                    </div>
                    <div class="carta-back">?</div>
                </div>
            `;
            carta.addEventListener("click", () => voltearCarta(carta));
            tablero.appendChild(carta);
        });

        function voltearCarta(carta) {
            if (bloqueo || carta === primeraCarta) return;
            carta.classList.add("volteada");

            if (!primeraCarta) {
                primeraCarta = carta;
                return;
            }

            segundaCarta = carta;
            verificarPareja();
        }

        function verificarPareja() {
            const img1 = primeraCarta.querySelector(".carta-front img").src;
            const img2 = segundaCarta.querySelector(".carta-front img").src;

            if (img1 === img2) {
                primeraCarta.removeEventListener("click", voltearCarta);
                segundaCarta.removeEventListener("click", voltearCarta);
                parejasEncontradas++;
                reset();

                if (parejasEncontradas === pokemones.length) {
                    setTimeout(() => {
                        const mensaje = document.createElement("div");
                        mensaje.textContent = "¡Lo lograste! Juego de memoria completo ";
                        mensaje.classList.add("mensaje-exito");
                        document.body.appendChild(mensaje);
                        setTimeout(() => mensaje.remove(), 2500);
                    }, 400);
                }
            } else {
                bloqueo = true;
                setTimeout(() => {
                    primeraCarta.classList.remove("volteada");
                    segundaCarta.classList.remove("volteada");
                    reset();
                }, 1000);
            }
        }

        function reset() {
            [primeraCarta, segundaCarta, bloqueo] = [null, null, false];
        }
    }
});

