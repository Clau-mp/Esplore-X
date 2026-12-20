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