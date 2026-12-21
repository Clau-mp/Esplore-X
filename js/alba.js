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

$(document).ready(function () {

    $('.choice-question-trivial').on('click', function () {
        if ($('#options-question-trivial').hasClass('answered')) return;

        $('#options-question-trivial').addClass('answered');
        $(this).addClass('selected');

        $('#answer-question-trivial').addClass('visible');
    });

    $('#next-question').on('click', function () {
        $('#answer-question-trivial').removeClass('visible');
        $('#options-question-trivial').removeClass('answered');
        $('.choice-question-trivial').removeClass('selected');

    });

});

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