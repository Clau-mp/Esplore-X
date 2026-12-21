/* INTRO ESPLORE-X */

(function () {

    const intro = document.querySelector(".intro");

    if (!intro) return;


    /* COMPROBAR TIPO DE NAVEGACIÓN */

    const parameters = new URLSearchParams(window.location.search);

    const navigation = performance.getEntriesByType("navigation")[0];


    /* OMITIR INTRO */

    if (parameters.get("skipIntro") === "true" ||
        navigation?.type === "back_forward") {

        intro.remove();

        parameters.delete("skipIntro");

        const query = parameters.toString();

        window.history.replaceState(
            window.history.state,
            "",
            window.location.pathname +
            (query ? "?" + query : "") +
            window.location.hash
        );

        return;

    }



    /* COMPROBAR GSAP */

    if (typeof gsap === "undefined") {

        intro.remove();
        return;

    }


    /* ELEMENTOS DE LA INTRO */

    const frame = ".intro-frame";
    const border = ".intro-border rect";
    const logo = ".intro-logo";
    const countdown = ".intro-countdown";

    const message = document.querySelector(".intro-message");

    const minutes = document.querySelector("#intro-minutes");
    const seconds = document.querySelector("#intro-seconds");
    const centiseconds = document.querySelector("#intro-centiseconds");


    /* ELEMENTOS DE LA HOME */

    const navbar = ".navbar";
    const planets = ".planet-swiper";
    const title = ".planet-title";
    const controls = ".planet-controls";
    const information = ".planet-info";


    /* CONFIGURACIÓN DE LA INTRO */

    const launchMessage = "INITIATING LAUNCH\nSEQUENCE...";

    const timer = {
        value: 300
    };

    const writing = {
        characters: 0
    };


    /* MOSTRAR INTRO */

    intro.close();
    intro.showModal();


    /* EVITAR CIERRE ANTICIPADO */

    intro.addEventListener("cancel", function (event) {

        event.preventDefault();

    });


    /* OCULTAR ELEMENTOS DE LA HOME */

    gsap.set(navbar, {
        opacity: 0,
        y: -25
    });

    gsap.set(planets, {
        opacity: 0,
        y: 120
    });

    gsap.set(title, {
        opacity: 0
    });

    gsap.set(controls, {
        opacity: 0
    });

    gsap.set(information, {
        opacity: 0
    });


    /* ACTUALIZAR CUENTA ATRÁS */

    function updateCountdown() {

        const total = Math.ceil(timer.value);

        const min = Math.floor(total / 6000);
        const sec = Math.floor((total % 6000) / 100);
        const cs = total % 100;

        minutes.textContent = String(min).padStart(2, "0");

        seconds.textContent = String(sec).padStart(2, "0");

        centiseconds.textContent = String(cs).padStart(2, "0");

    }


    /* EFECTO DE ESCRITURA */

    function writeMessage() {

        const characters = Math.floor(writing.characters);

        message.textContent = launchMessage.slice(0, characters);

    }


    /* FINALIZAR INTRO */

    function finishIntro() {

        gsap.set([navbar, planets], {
            clearProps: "opacity,transform"
        });

        gsap.set([title, controls, information], {
            clearProps: "opacity"
        });

        intro.close();

        intro.remove();

    }


    /* SECUENCIA DE ANIMACIÓN */

    const animation = gsap.timeline({

        onComplete: finishIntro

    });


    /* DIBUJAR MARCO */

    animation.to(border, {

        strokeDashoffset: 0,
        duration: 0.6,
        ease: "power2.inOut"

    }, 0);


    /* APARICIÓN DEL LOGOTIPO */

    animation.fromTo(logo,

        {
            opacity: 0,
            y: -10
        },

        {
            opacity: 1,
            y: 0,
            duration: 0.4,
            ease: "power2.out"
        },

        0.3

    );


    /* APARICIÓN DEL CONTADOR */

    animation.fromTo(countdown,

        {
            opacity: 0,
            scale: 0.9
        },

        {
            opacity: 1,
            scale: 1,
            duration: 0.5,
            ease: "power3.out"
        },

        0.5

    );


    /* ESCRITURA DEL MENSAJE */

    animation.to(writing, {

        characters: launchMessage.length,
        duration: 0.8,
        ease: "none",
        onUpdate: writeMessage

    }, 0.6);


    /* CUENTA ATRÁS */

    animation.to(timer, {

        value: 0,
        duration: 3,
        ease: "none",
        onUpdate: updateCountdown

    }, 0.7);


        /* MENSAJE DE DESPEGUE */

    animation.call(function () {

        message.textContent = "LIFT OFF.";

    }, [], 3.7);


    /* DESAPARICIÓN DE LOS TEXTOS */

    animation.to([logo, countdown, message], {

        opacity: 0,
        duration: 0.3,
        ease: "power2.in"

    }, 4);


    /* EXPANSIÓN DEL MARCO */

    animation.to(frame, {

        scale: 1.2,
        opacity: 0,
        duration: 0.5,
        ease: "power3.in"

    }, 4);


    /* APARICIÓN DEL FONDO ESTRELLADO */

    animation.to(intro, {

        opacity: 0,
        duration: 0.7,
        ease: "power2.inOut"

    }, 4.2);


    /* ENTRADA DE LOS PLANETAS */

    animation.to(planets, {

        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "power3.out"

    }, 4.6);


    /* APARICIÓN DEL NOMBRE DEL PLANETA */

    animation.to(title, {

        opacity: 1,
        duration: 0.5,
        ease: "power2.out"

    }, 4.7);


    /* ENTRADA DE LA NAVBAR */

    animation.to(navbar, {

        opacity: 1,
        y: 0,
        duration: 0.5,
        ease: "power2.out"

    }, 4.8);


    /* APARICIÓN DE LOS CONTROLES */

    animation.to(controls, {

        opacity: 1,
        duration: 0.4,
        ease: "power2.out"

    }, 4.9);


    /* APARICIÓN DE LOS DATOS CIENTÍFICOS */

    animation.to(information, {

        opacity: 1,
        duration: 0.4,
        ease: "power2.out"

    }, 5);

})();