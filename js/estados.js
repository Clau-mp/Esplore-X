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