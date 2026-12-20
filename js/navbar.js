$(document).ready(function () {

    const hamburger = $(".navbar .hamburger");
    const navMenu = $(".navbar .nav-menu");
    const desktop = window.matchMedia("(min-width: 1024px)");


    /* CERRAR MENÚ */

    function closeMenu() {

        hamburger.removeClass("active");
        navMenu.removeClass("active");

        $("body").removeClass("menu-open");

        hamburger.attr("aria-expanded", "false");

    }


    /* ABRIR Y CERRAR MENÚ */

    hamburger.on("click", function () {

        hamburger.toggleClass("active");
        navMenu.toggleClass("active");

        $("body").toggleClass("menu-open");

        hamburger.attr("aria-expanded", hamburger.hasClass("active"));

    });


    /* CERRAR AL PULSAR UN ENLACE */

    navMenu.find("a").on("click", function () {

        closeMenu();

    });


    /* CERRAR CON LA TECLA ESC */

    $(document).on("keydown", function (event) {

        if (event.key === "Escape" && navMenu.hasClass("active")) {

            closeMenu();
            hamburger.trigger("focus");

        }

    });


    /* CERRAR AL CAMBIAR ENTRE TABLET Y DESKTOP */

    desktop.addEventListener("change", closeMenu);

});