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



/* GALLERY FOTOS */

$(document).ready(function () {

    if (typeof AOS !== "undefined") {
        AOS.init({
            duration: 700,
            once: true
        });
    }

    if (typeof Typed !== "undefined" && $("#typed-space").length > 0) {
    new Typed("#typed-space", {
        strings: ["SPACE", "PLANETS", "NEBULAE", "GALAXIES", "COSMOS"],
        typeSpeed: 80,
        backSpeed: 45,
        backDelay: 1800,
        loop: true
        });
    }

    if ($("#gallery-grid").length === 0) {
        return;
    }

    var busquedaActual = "Solar System";
    var offsetActual = 0;
    var fotosGuardadas = {}; 

    function limpiarTexto(htmlTexto) {
        if (!htmlTexto) {
            return "";
        }
        return $("<div>").html(htmlTexto).text().trim();
    }

    /* PRINCIPAL fetch */
    function cargarImagenes(busqueda, limite, offset, esCargarMas) {
        var contenedor = $("#gallery-grid");

        //  Carga
        if (!esCargarMas) {
            $("#gallery-grid").empty();
            $("#gallery-status").html("<p>Connecting to deep space...</p>");
            $("#load-more-btn").hide();
        } else {
            $("#load-more-btn").text("LOADING...");
        }

        // URL Wikimedia Commons con tematica espacial
        var consultaEspacial = "filetype:bitmap (space) " + busqueda;

        var url = "https://commons.wikimedia.org/w/api.php" +
            "?action=query" +
            "&generator=search" +
            "&gsrnamespace=6" +
            "&gsrsearch=" + encodeURIComponent(consultaEspacial) +
            "&gsrlimit=" + limite +
            "&gsroffset=" + offset +
            "&prop=imageinfo" +
            "&iiprop=url|extmetadata" +
            "&iiurlwidth=600" +
            "&format=json" +
            "&origin=*";

        fetch(url)
            .then(function (respuesta) {
                return respuesta.json();
            })
            .then(function (datos) {
                $("#gallery-status").empty();
                $("#load-more-btn").text("LOAD MORE").show();

                // Vacio
                if (!datos.query || !datos.query.pages) {
                    if (!esCargarMas) {
                        $("#gallery-status").html("<p>No space images found for \"" + busqueda + "\". Try another term!</p>");
                    }
                    return;
                }

                var paginas = datos.query.pages;
                var ids = Object.keys(paginas);

                // Con datos
                for (var i = 0; i < ids.length; i++) {
                    var pagina = paginas[ids[i]];

                    if (!pagina.imageinfo || pagina.imageinfo.length === 0) {
                        continue;
                    }

                    var info = pagina.imageinfo[0];
                    var meta = info.extmetadata || {};

                    var tituloLimpio = pagina.title
                        .replace("File:", "")
                        .replace(/\.[^/.]+$/, "");

                    var descripcion = meta.ImageDescription
                        ? limpiarTexto(meta.ImageDescription.value)
                        : "Space photograph from Wikimedia Commons.";

                    var artista = meta.Artist
                        ? limpiarTexto(meta.Artist.value)
                        : "NASA / ESA / Wikimedia Commons";

                    var licencia = meta.LicenseShortName
                        ? limpiarTexto(meta.LicenseShortName.value)
                        : "Public Domain";

                    var imagenMini = info.thumburl || info.url;
                    var imagenGrande = info.url;

                    // Datos modal
                    fotosGuardadas[pagina.pageid] = {
                        titulo: tituloLimpio,
                        descripcion: descripcion,
                        artista: artista,
                        licencia: licencia,
                        imagen: imagenGrande
                    };

                    var tarjeta =
                        "<article class='gallery-card' data-id='" + pagina.pageid + "' data-aos='fade-up'>" +
                            "<img src='" + imagenMini + "' alt='" + tituloLimpio + "' loading='lazy'>" +
                            "<div class='gallery-card-overlay'>" +
                                "<h3 class='gallery-card-title'>" + tituloLimpio + "</h3>" +
                            "</div>" +
                        "</article>";

                    contenedor.append(tarjeta);
                }

                if (typeof AOS !== "undefined") {
                    AOS.refresh();
                }
            })

            .catch(function () {
                // Error
                $("#load-more-btn").text("MORE");
                $("#gallery-status").html(
                    "<p class='status-error'>Sorry, you returned to Earth. Could not load space images.</p>"
                );
            });
    }

    /* CARGA DE FOTOS */
    cargarImagenes(busquedaActual, 12, 0, false);
    offsetActual = 12;

    /* FILTROS */
    $(".filter-btn").on("click", function () {
        $(".filter-btn").removeClass("active");
        $(this).addClass("active");

        busquedaActual = $(this).attr("data-category");
        offsetActual = 12;
        $("#gallery-search-input").val("");

        cargarImagenes(busquedaActual, 12, 0, false);
    });

    /* BUSCADOR */
    $("#gallery-search-form").on("submit", function (event) {
        event.preventDefault();

        var texto = $("#gallery-search-input").val().trim();
        if (texto === "") {
            return;
        }

        $(".filter-btn").removeClass("active");
        busquedaActual = texto;
        offsetActual = 12;

        cargarImagenes(busquedaActual, 12, 0, false);
    });

    /* BOTÓN LOAD MORE */
    $("#load-more-btn").on("click", function () {
        cargarImagenes(busquedaActual, 6, offsetActual, true);
        offsetActual = offsetActual + 6;
    });

    /* ABRIR DETALLE */
    $(document).on("click", ".gallery-card", function () {
        var id = $(this).attr("data-id");
        var foto = fotosGuardadas[id];

        if (!foto) {
            return;
        }

        $("#modal-img").attr("src", foto.imagen).attr("alt", foto.titulo);
        $("#modal-title").text(foto.titulo);
        $("#modal-description").text(foto.descripcion);
        $("#modal-artist").text(foto.artista);
        $("#modal-license").text(foto.licencia);

        $("#image-modal").addClass("open").attr("aria-hidden", "false");
        $("body").addClass("menu-open");
    });

    /* CERRAR MODAL */
    function cerrarModal() {
        $("#image-modal").removeClass("open").attr("aria-hidden", "true");
        $("body").removeClass("menu-open");
    }

    $("#modal-close, .modal-backdrop").on("click", cerrarModal);

    $(document).on("keydown", function (event) {
        if (event.key === "Escape" && $("#image-modal").hasClass("open")) {
            cerrarModal();
        }
    });

});