/* ESTADOS DE LA API */


/* OCULTAR TODOS LOS ESTADOS */

function hideStates() {

    $(".api-state").prop("hidden", true);

}


/* MOSTRAR ESTADO DE CARGA */

function showLoading() {

    hideStates();

    $("#state-loading").prop("hidden", false);

}


/* MOSTRAR ESTADO SIN RESULTADOS */

function showEmpty() {

    hideStates();

    $("#state-empty").prop("hidden", false);

}


/* MOSTRAR ESTADO DE ERROR */

function showError() {

    hideStates();

    $("#state-error").prop("hidden", false);

}


/* =================================================== */


/* BOTONES DE PRUEBA */

$(document).ready(function () {

    if (!$(".state-test").length) return;

    let retryTimer;


    /* ESTADO INICIAL */

    showLoading();


    /* CANCELAR SIMULACIÓN ANTERIOR */

    $(".state-test button").on("click", function () {

        clearTimeout(retryTimer);

    });


    /* PROBAR CARGA */

    $("#test-loading").on("click", showLoading);


    /* PROBAR SIN RESULTADOS */

    $("#test-empty").on("click", showEmpty);


    /* PROBAR ERROR */

    $("#test-error").on("click", showError);


    /* SIMULAR REINTENTO */

    $(".state-retry").on("click", function () {

        showLoading();

        retryTimer = setTimeout(showError, 2000);

    });

});