document.getElementById("newsletter-form").addEventListener("submit", function(e){


    e.preventDefault();
    const email = document.getElementById("newsletter-email").value;
    const errorMns = document.getElementById("newsletter-error");

    if (!email.includes("@") || !email.includes(".")){
        errorMns.textContent = "Please enter a valid email address.";
        errorMns.style.color= "#e05a47";
        errorMns.classList.add("visible");
    }else {
        errorMns.textContent= "¡Thanks for subscribing to Esplore-X!";
        errorMns.style.color = "#FFFFFF";
        errorMns.classList.add("visible");
        this.reset();
    }
});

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

/* =========================================
   ABOUT
   ========================================= */

$(document).ready(function () {

    if (typeof AOS !== "undefined") {
        AOS.init({
            duration: 700,
            once: true
        });
    }

    if (typeof Typed !== "undefined" && $("#typed-about").length > 0) {
        new Typed("#typed-about", {
            strings: ["the Solar System.", "real space data.", "cosmic photography.", "interactive astronomy."],
            typeSpeed: 65,
            backSpeed: 35,
            backDelay: 1600,
            loop: true
        });
    }

    if (typeof SimpleParallax !== "undefined") {
        var sateliteArriba = document.querySelectorAll(".parallax-up");
        if (sateliteArriba.length > 0) {
            new SimpleParallax(sateliteArriba, {
                scale: 1.2,
                delay: 0.5,
                orientation: "up",
                overflow: true
            });
        }

        var sateliteAbajo = document.querySelectorAll(".parallax-down");
        if (sateliteAbajo.length > 0) {
            new SimpleParallax(sateliteAbajo, {
                scale: 1.2,
                delay: 0.5,
                orientation: "down",
                overflow: true
            });
        }
    }

});