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
var txtNext     = btnNext.querySelector("p");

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