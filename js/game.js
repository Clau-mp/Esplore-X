(() => {

    /* CONFIGURACIÓN DEL JUEGO */

    var TIEMPO = 20;
    var PUNTOS = 100;

    const archivoPreguntas = "preguntas_espacio.json";

  var q$ = (s) => document.querySelector(s);
  var barraCont = q$("#question-trivial .progress");
  var barra = q$("#question-trivial .progress-bar");
  var elPuntos = q$("#pointer-question-trivial");
  var elPregunta = q$("#promt-question-trivial");
  var contOpc = q$("#options-question-trivial");
  var botones = document.querySelectorAll(".choice-question-trivial");
  var panel = q$("#answer-question-trivial");
  var elResultado = q$("#correct-incorrect");
  var elExplic = q$("#explanation");
  var btnNext = q$("#next-question");
  var btnGeneral = q$("#btn-general");
  var dropdown = q$("#filter-header-trivial .dropdown");
  var resumen = dropdown.querySelector("summary");
  var botonesPlaneta = dropdown.querySelectorAll("[data-planet]");
  var [elProgreso, elTiempo, elRacha, elPrecision] =
    document.querySelectorAll("#counter-trivial .value-stat-trivial");
  var elCategoria = q$("#category-question-trivial p") || q$("#category-question-trivial");

  var preguntas = [], opciones = [];
  var actual = 0, aciertos = 0, racha = 0, puntos = 0, restante = TIEMPO;
  var respondido = true, timer = null, carga = 0;
  var planeta = null;

  async function iniciar() {
  var estaCarga = ++carga;
  clearInterval(timer);
  preguntas = [];
  actual = aciertos = racha = puntos = 0;
  respondido = true;
  elPregunta.textContent = "Loading questions...";
  elPuntos.textContent = `+${PUNTOS} pt`;
  elTiempo.textContent = `${TIEMPO}s`;
  contOpc.hidden = false;
  botones.forEach((b) => {
    b.disabled = true;
    b.classList.remove("correct", "incorrect");
    b.querySelector(".option-text").textContent = "";
  });
  panel.classList.remove("visible");
  actualizarStats();

  try {
    var res = await fetch(archivoPreguntas);
    if (!res.ok) throw new Error(res.status);
    var datos = await res.json();
    if (estaCarga !== carga) return;

    var lista = datos.preguntas.filter(
      (p) => !planeta || p.planet?.toLowerCase() === planeta
    );
    if (!lista.length) throw new Error("Sin preguntas");

    preguntas = mezclar(lista).slice(0, 10).map((p) => ({
      question: { text: p.pregunta },
      correctAnswer: p.respuesta_correcta,
      incorrectAnswers: p.opciones.filter((o) => o !== p.respuesta_correcta),
    }));
    mostrar();
  } catch (e) {
    if (estaCarga !== carga) return;
    console.error(e);
    elPregunta.textContent = "The questions could not be loaded.";
    mostrarPanel("Loading error", "Please try again.", "RETRY");
  }
}

function elegirFiltro(boton) {
  planeta = boton ? boton.dataset.planet : null;
  var nombre = boton ? boton.textContent.trim() : null;

  elCategoria.textContent = nombre || "Space";
  resumen.textContent = nombre || "Choose a planet";
  resumen.classList.toggle("pill--active", !!boton);
  btnGeneral.classList.toggle("pill--active", !boton);
  dropdown.open = false;
  iniciar();
}

function mezclar(lista) {
  for (var i = lista.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    [lista[i], lista[j]] = [lista[j], lista[i]];
  }
  return lista;
}

function mostrar() {
  var q = preguntas[actual];
  respondido = false;
  opciones = mezclar([...q.incorrectAnswers, q.correctAnswer]);
  elPregunta.textContent = q.question.text;
  botones.forEach((b, i) => {
    b.disabled = false;
    b.classList.remove("correct", "incorrect");
    b.querySelector(".option-text").textContent = opciones[i];
  });
  panel.classList.remove("visible");
  actualizarStats();
  arrancarTemporizador();
}

function arrancarTemporizador() {
  clearInterval(timer);
  restante = TIEMPO;
  elTiempo.textContent = `${restante}s`;
  timer = setInterval(() => {
    restante--;
    elTiempo.textContent = `${restante}s`;
    if (restante <= 0) responder(null);
  }, 1000);
}

function responder(i) {
  if (respondido) return;
  respondido = true;
  clearInterval(timer);

  var correcta = preguntas[actual].correctAnswer;
  var acierto = i !== null && opciones[i] === correcta;
  botones.forEach((b, j) => {
    b.disabled = true;
    if (opciones[j] === correcta) b.classList.add("correct");
  });
  if (i !== null && !acierto) botones[i].classList.add("incorrect");

  if (acierto) { aciertos++; racha++; puntos += PUNTOS; } else { racha = 0; }

  mostrarPanel(
    acierto ? "¡CORRECTA!" : i === null ? "SE ACABÓ EL TIEMPO" : "INCORRECTA",
    `Respuesta correcta: ${correcta}`,
    actual === preguntas.length - 1 ? "VER RESULTADO" : "NEXT"
  );
  actualizarStats(true);

  elResultado.classList.toggle("es-correcta", acierto);
}

function mostrarPanel(titulo, texto, boton) {
  elResultado.textContent = titulo;
  elExplic.textContent = texto;
  btnNext.textContent = boton;
  panel.classList.add("visible");
}

function actualizarStats(contarActual = false) {
  var total = preguntas.length || 10;
  var respondidas = actual + (contarActual ? 1 : 0);
  var pct = respondidas ? (aciertos / respondidas) * 100 : 0;
  var avance = Math.round((respondidas / total) * 100);

  elProgreso.textContent = `${Math.min(actual + 1, total)}/${total}`;
  elRacha.textContent = racha;
  elPrecision.textContent = `${pct.toFixed(1).replace(".", ",")}%`;
  barra.style.width = `${avance}%`;
  barraCont.setAttribute("aria-valuenow", avance);
}

function fin() {
  elPregunta.textContent = `Fin del juego: ${aciertos} de ${preguntas.length} aciertos`;
  elPuntos.textContent = `${puntos} pt`;
  contOpc.hidden = true;
  preguntas = [];
  mostrarPanel("¡GRACIAS POR JUGAR!", `Has conseguido ${puntos} puntos.`, "JUGAR DE NUEVO");
}

botones.forEach((b, i) => b.addEventListener("click", () => responder(i)));
btnGeneral.addEventListener("click", () => elegirFiltro(null));
botonesPlaneta.forEach((b) => b.addEventListener("click", () => elegirFiltro(b)));
btnNext.addEventListener("click", () => {
  if (!preguntas.length) return iniciar();
  actual++;
  if (actual < preguntas.length) mostrar(); else fin();
});

iniciar();
})();