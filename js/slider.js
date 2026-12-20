/* CARRUSEL DE PLANETAS */
$(document).ready(function () {

    const slider = $(".planet-slider");

    if (!slider.length) return;


    /* CONFIGURACIÓN DE SWIPER */
    new Swiper(".planet-swiper", {

        slidesPerView: "auto",
        centeredSlides: true,
        initialSlide: 2,
        loop: true,
        speed: 750,
        grabCursor: true,
        spaceBetween: 0,


        /* FLECHAS DE NAVEGACIÓN */
        navigation: {
            nextEl: ".planet-next",
            prevEl: ".planet-prev",
            addIcons: false
        },


        /* EVENTOS DEL CARRUSEL */
        on: {
            init: updatePlanet,
            slideChange: updatePlanet
        }

    });


    /* ACTUALIZAR PLANETA */
    function updatePlanet(swiper) {

        const activeSlide = swiper.slides[swiper.activeIndex];

        if (!activeSlide) return;

        const data = activeSlide.dataset;


        /* ACTUALIZAR NOMBRE */
        $(".planet-title").text(data.name);

        $(".planet-title").toggleClass(
            "long-title",
            data.name.length >= 7
        );


        /* ACTUALIZAR COLOR */
        slider.css("--planet-color", `var(--${data.planet})`);


        /* ACTUALIZAR ENLACE DISCOVER */
        $(".discover-button").attr(
            "href",
            `planets.html?planet=${data.name.toLowerCase()}`
        );


        /* ACTUALIZAR DATOS CIENTÍFICOS */
        $("#planet-radius").text(data.radius);
        $("#planet-gravity").text(data.gravity);
        $("#planet-temperature").text(data.temperature);
        $("#planet-orbit").text(data.orbit);
        $("#planet-moons").text(data.moons);

    }

});