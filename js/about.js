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