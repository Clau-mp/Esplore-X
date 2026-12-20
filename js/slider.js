/* CARRUSEL DE PLANETAS */
$(document).ready(function () {

    const planetSlider = new Swiper(".planet-swiper", {

        slidesPerView: "auto",
        centeredSlides: true,
        initialSlide: 2,
        loop: true,
        speed: 750,
        grabCursor: true,
        spaceBetween: 0,

        /* NAVEGACIÓN POR TECLADO */
        keyboard: {
            enabled: true
        },

        /* FLECHAS DE NAVEGACIÓN */
        navigation: {
            nextEl: ".planet-next",
            prevEl: ".planet-prev"
        },

        /* CAMBIO DE PLANETA */
        on: {

            slideChange: function () {

                const activeSlide = this.slides[this.activeIndex];

                if (!activeSlide) return;

                const planetName = activeSlide.dataset.name;
                const planetColor = activeSlide.dataset.planet;

                /* ACTUALIZAR NOMBRE */
                $(".planet-title").text(planetName);

                /* ACTUALIZAR COLOR */
                $(".planet-slider").css(
                    "--planet-color",
                    `var(--${planetColor})`
                );

                /* ACTUALIZAR ENLACE */
                $(".discover-button").attr(
                    "href",
                    `planets.html?planet=${planetName.toLowerCase()}`
                );

            }

        }

    });

});