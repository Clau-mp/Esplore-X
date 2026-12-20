/* CARRUSEL DE PLANETAS */
$(document).ready(function () {

    const slider = $(".planet-slider");

    if (!slider.length) return;

    const title = $(".planet-title span");
    const stats = $(".planet-stat dd");

    let animation;
    let currentPlanet;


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

        if (currentPlanet === data.planet) return;

        const firstLoad = !currentPlanet;

        currentPlanet = data.planet;


        /* ACTUALIZAR COLOR */
        slider.css("--planet-color", `var(--${data.planet})`);


        /* ACTUALIZAR ENLACE DISCOVER */
        $(".discover-button").attr(
            "href",
            `planets.html?planet=${data.name.toLowerCase()}`
        );


        /* PRIMERA CARGA */
        if (firstLoad || typeof gsap === "undefined") {

            updateContent(data);
            return;

        }


        /* DETENER ANIMACIÓN ANTERIOR */
        if (animation) {

            animation.kill();

        }


        /* ANIMACIÓN DE CAMBIO DE PLANETA */
        animation = gsap.timeline();


        /* OCULTAR NOMBRE */
        animation.to(title, {

            y: -20,
            opacity: 0,
            duration: 0.2,
            ease: "power2.in"

        });


        /* OCULTAR DATOS */
        animation.to(stats, {

            y: -8,
            opacity: 0,
            duration: 0.15,
            ease: "power2.in"

        }, 0);


        /* CAMBIAR INFORMACIÓN */
        animation.call(function () {

            updateContent(data);

        });


        /* MOSTRAR NUEVO NOMBRE */
        animation.fromTo(title,

            {
                y: 30,
                opacity: 0
            },

            {
                y: 0,
                opacity: 1,
                duration: 0.5,
                ease: "power3.out"
            }

        );


        /* MOSTRAR NUEVOS DATOS */
        animation.fromTo(stats,

            {
                y: 12,
                opacity: 0
            },

            {
                y: 0,
                opacity: 1,
                duration: 0.35,
                stagger: 0.05,
                ease: "power2.out"
            },

            0.3

        );

    }


    /* ACTUALIZAR CONTENIDO */
    function updateContent(data) {

        title.text(data.name);


        /* AJUSTAR NOMBRES LARGOS */
        $(".planet-title").toggleClass(
            "long-title",
            data.name.length >= 7
        );


        /* ACTUALIZAR DATOS CIENTÍFICOS */
        $("#planet-radius").text(data.radius);
        $("#planet-gravity").text(data.gravity);
        $("#planet-temperature").text(data.temperature);
        $("#planet-orbit").text(data.orbit);
        $("#planet-moons").text(data.moons);

    }

});