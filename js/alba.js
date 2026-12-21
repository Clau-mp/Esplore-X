var API = "https://the-trivia-api.com/v2/questions?limit=10&difficulties=easy,medium";
var TIEMPO = 30;
var PUNTOS = 100;

var barraCont = $(".progress");
var barra     = $(".progress-bar");

var elCategoria = $("#category-question-trivial p");
var elPuntos    = $("#pointer-question-trivial p");
var elPregunta  = $("#promt-question-trivial");

var contOpc = $("#options-question-trivial");
var botones = document.querySelectorAll(".choice-question-trivial");

var panel       = $("#answer-question-trivial");
var elResultado = $("#correct-incorrect");
var elExplic    = $("#explanation");
var btnNext     = $("#next-question");

var $ = (s) => document.querySelector(s);

var [elProgreso, elTiempo, elRacha, elPrecision] =
  document.querySelectorAll("#counter-trivial .value-stat-trivial");

function arrancarTemporizador() {
  clearInterval(timer);
  restante = TIEMPO;
  elTiempo.textContent = `${restante} s`;
  timer = setInterval(() => {
    restante--;
    elTiempo.textContent = `${restante} s`;
    if (restante <= 0) responder(null);
  }, 1000);
}

// INICIO

botones.forEach((b, i) => b.addEventListener("click", () => responder(i)));

btnNext.addEventListener("click", () => {
  if (terminado) return iniciar();
  actual++;
  if (actual < preguntas.length) mostrar(); else fin();
})

iniciar();


// TRIVIAL PREGUNTAS

let preguntas = [];
let opciones = [];
let actual = 0;
let aciertos = 0;
let racha = 0;
let respondido = false;
let terminado = false;
let timer = null;
let restante = TIEMPO;

async function iniciar() {
  actual = 0; aciertos = 0; racha = 0; terminado = false;
  elPregunta.textContent = "Cargando preguntas...";
  contOpc.style.display = "";
  panel.style.display = "none";
  actualizarStats();
  try {
    const res = await fetch(API);
    if (!res.ok) throw new Error(res.status);
    preguntas = await res.json();
    mostrar();
  } catch (e) {
    elPregunta.textContent = "No se pudieron cargar las preguntas. Inténtalo de nuevo.";
  }
}

function mostrar() {
  const q = preguntas[actual];
  respondido = false;
  opciones = mezclar([...q.incorrectAnswers, q.correctAnswer]);

  elCategoria.textContent = q.category;
  elPuntos.textContent = `+${PUNTOS} pt`;
  elPregunta.textContent = q.question.text;

  botones.forEach((b, i) => {
    b.disabled = false;
    b.classList.remove("correct", "incorrect");
    b.querySelectorAll("p")[1].textContent = opciones[i];
  });

  panel.style.display = "none";
  actualizarStats();
  arrancarTemporizador();
}

// RESPUESTA TRIVIAL

function responder(i) {
  if (respondido) return;
  respondido = true;
  clearInterval(timer);

  const q = preguntas[actual];
  const acierto = i !== null && opciones[i] === q.correctAnswer;

  botones.forEach((b, j) => {
    b.disabled = true;
    if (opciones[j] === q.correctAnswer) b.classList.add("correct");
  });
  if (i !== null && !acierto) botones[i].classList.add("incorrect");

  if (acierto) { aciertos++; racha++; } else { racha = 0; }

  elResultado.textContent = acierto ? "¡Correcto!" : (i === null ? "Se acabó el tiempo" : "Incorrecto");
  elExplic.textContent = `Respuesta correcta: ${q.correctAnswer}`;
  txtNext.textContent = actual === preguntas.length - 1 ? "Ver resultado" : "Next ->";
  panel.style.display = "";
  actualizarStats(true);
}

// TEMPORIZADOR

function arrancarTemporizador() {
  clearInterval(timer);
  restante = TIEMPO;
  elTiempo.textContent = `${restante} s`;
  timer = setInterval(() => {
    restante--;
    elTiempo.textContent = `${restante} s`;
    if (restante <= 0) responder(null);
  }, 1000);
}

// BARRA DE PROGRESO

function actualizarStats(contarActual = false) {
  const total = preguntas.length || 10;
  const respondidas = actual + (contarActual ? 1 : 0);
  const pct = respondidas ? Math.round((aciertos / respondidas) * 100) : 0;

  elProgreso.textContent = `${Math.min(actual + 1, total)} / ${total}`;
  elRacha.textContent = racha;
  elPrecision.textContent = `${pct} %`;

  const avance = Math.round((respondidas / total) * 100);
  barra.style.width = `${avance}%`;
  barraCont.setAttribute("aria-valuenow", avance);
}

// FINAL

function fin() {
  terminado = true;
  clearInterval(timer);
  elPregunta.textContent = `Fin del juego: ${aciertos} de ${preguntas.length} aciertos`;
  contOpc.style.display = "none";
  elResultado.textContent = "¡Gracias por jugar!";
  elExplic.textContent = "";
  txtNext.textContent = "Jugar de nuevo";
}