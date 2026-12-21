/* =========================================
   GALLERY
   ========================================= */

$(document).ready(function () {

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


    /* ANIMACIONES AOS */
    if (typeof AOS !== "undefined") {

        AOS.init({
            duration: 700,
            once: true
        });

    }


    /* COMPROBAR GALERÍA */

    if ($("#gallery-grid").length === 0) return;


    /* VARIABLES */

    let busquedaActual = "Solar System";
    let offsetActual = 0;
    let fotosGuardadas = {};
    let ultimaPeticion = 0;

    const contenedor = $("#gallery-grid");
    const botonMas = $("#load-more-btn");


    /* LIMPIAR TEXTO DE LA API */

    function limpiarTexto(htmlTexto) {

        if (!htmlTexto) return "";

        const plantilla = document.createElement("template");

        plantilla.innerHTML = htmlTexto;

        return plantilla.content.textContent.trim();

    }


    /* CARGAR IMÁGENES DESDE WIKIMEDIA COMMONS */

    function cargarImagenes() {

        ultimaPeticion++;

        const peticion = ultimaPeticion;

        const limite = offsetActual === 0 ? 12 : 6;


        /* MOSTRAR ESTADO DE CARGA */

        showLoading();

        botonMas.prop("hidden", true);


        /* URL DE LA API */

        const consultaEspacial = "filetype:bitmap (space) " + busquedaActual;

        const url = "https://commons.wikimedia.org/w/api.php" +
            "?action=query" +
            "&generator=search" +
            "&gsrnamespace=6" +
            "&gsrsearch=" + encodeURIComponent(consultaEspacial) +
            "&gsrlimit=" + limite +
            "&gsroffset=" + offsetActual +
            "&prop=imageinfo" +
            "&iiprop=url|extmetadata" +
            "&iiurlwidth=600" +
            "&format=json" +
            "&origin=*";


        /* PETICIÓN A LA API */

        fetch(url)

            .then(function (respuesta) {

                if (!respuesta.ok) {

                    throw new Error("Connection error");

                }

                return respuesta.json();

            })

            .then(function (datos) {

                /* IGNORAR BÚSQUEDAS ANTERIORES */

                if (peticion !== ultimaPeticion) return;


                /* COMPROBAR ERRORES DE LA API */

                if (datos.error) {

                    throw new Error("API error");

                }


                /* OCULTAR ESTADO DE CARGA */

                hideStates();


                /* COMPROBAR SI HAY RESULTADOS */

                if (!datos.query || !datos.query.pages) {

                    if (contenedor.children().length === 0) {

                        showEmpty();

                    }

                    return;

                }


                /* OBTENER IMÁGENES */

                const paginas = datos.query.pages;

                const ids = Object.keys(paginas);


                /* GENERAR TARJETAS */

                for (let i = 0; i < ids.length; i++) {

                    const pagina = paginas[ids[i]];

                    if (!pagina.imageinfo || pagina.imageinfo.length === 0) {

                        continue;

                    }

                    const info = pagina.imageinfo[0];

                    if (!info.url) continue;

                    const meta = info.extmetadata || {};


                    /* INFORMACIÓN DE LA IMAGEN */

                    const tituloLimpio = pagina.title
                        .replace("File:", "")
                        .replace(/\.[^/.]+$/, "");

                    const descripcion = meta.ImageDescription
                        ? limpiarTexto(meta.ImageDescription.value)
                        : "Space photograph from Wikimedia Commons.";

                    const artista = meta.Artist
                        ? limpiarTexto(meta.Artist.value)
                        : "Unknown author";

                    const licencia = meta.LicenseShortName
                        ? limpiarTexto(meta.LicenseShortName.value)
                        : "License unavailable";

                    const imagenMini = info.thumburl || info.url;

                    const imagenGrande = info.url;


                    /* GUARDAR DATOS PARA EL MODAL */

                    fotosGuardadas[pagina.pageid] = {

                        titulo: tituloLimpio,
                        descripcion: descripcion,
                        artista: artista,
                        licencia: licencia,
                        imagen: imagenGrande

                    };


                    /* CREAR TARJETA */

                    const tarjeta = $("<article>")
                        .addClass("gallery-card")
                        .attr("data-id", pagina.pageid)
                        .attr("data-aos", "fade-up");


                    /* CREAR IMAGEN */

                    const imagen = $("<img>")
                        .attr("src", imagenMini)
                        .attr("alt", tituloLimpio)
                        .attr("loading", "lazy");


                    /* CREAR INFORMACIÓN DE LA TARJETA */

                    const overlay = $("<div>")
                        .addClass("gallery-card-overlay");

                    const titulo = $("<h3>")
                        .addClass("gallery-card-title")
                        .text(tituloLimpio);


                    /* INSERTAR TARJETA EN LA GALERÍA */

                    overlay.append(titulo);

                    tarjeta.append(imagen, overlay);

                    contenedor.append(tarjeta);

                }


                /* MOSTRAR ESTADO SIN RESULTADOS */

                if (contenedor.children().length === 0) {

                    showEmpty();

                    return;

                }


                /* COMPROBAR SI HAY MÁS IMÁGENES */

                if (datos.continue &&
                    typeof datos.continue.gsroffset === "number") {

                    offsetActual = datos.continue.gsroffset;

                    botonMas.prop("hidden", false);

                }


                /* ACTUALIZAR ANIMACIONES */

                if (typeof AOS !== "undefined") {

                    AOS.refreshHard();

                }

            })


            /* ERROR DE CONEXIÓN */

            .catch(function () {

                if (peticion !== ultimaPeticion) return;

                showError();

                botonMas.prop("hidden", true);

            });

    }


    /* REALIZAR NUEVA BÚSQUEDA */

    function nuevaBusqueda(texto) {

        busquedaActual = texto;

        offsetActual = 0;

        fotosGuardadas = {};

        contenedor.empty();

        cargarImagenes();

    }


    /* CARGA INICIAL */

    cargarImagenes();


    /* FILTROS */

    $(".filter-btn").on("click", function () {

        $(".filter-btn").removeClass("active");

        $(this).addClass("active");

        $("#gallery-search-input").val("");

        const categoria = $(this).attr("data-category");

        nuevaBusqueda(categoria);

    });


    /* BUSCADOR */

    $("#gallery-search-form").on("submit", function (event) {

        event.preventDefault();

        const texto = $("#gallery-search-input").val().trim();

        if (texto === "") return;

        $(".filter-btn").removeClass("active");

        nuevaBusqueda(texto);

    });


    /* BOTÓN CARGAR MÁS IMÁGENES */

    botonMas.on("click", cargarImagenes);


    /* BOTÓN REINTENTAR CONEXIÓN */

    $(".state-retry").on("click", cargarImagenes);


    /* ABRIR DETALLE DE LA IMAGEN */

$(document).on("click", ".gallery-card", function () {

    const id = $(this).attr("data-id");

    const foto = fotosGuardadas[id];

    if (!foto) return;


    /* MOSTRAR MINIATURA INMEDIATAMENTE */

    const miniatura = $(this).find("img").clone();

    miniatura.removeAttr("loading");

    $(".modal-image-wrapper").empty().append(miniatura);


    /* CARGAR IMAGEN EN ALTA RESOLUCIÓN */

    const imagenGrande = new Image();

    imagenGrande.alt = foto.titulo;

    imagenGrande.onload = function () {

        miniatura.replaceWith(imagenGrande);

    };

    imagenGrande.src = foto.imagen;


    /* ACTUALIZAR INFORMACIÓN */

    $("#modal-title").text(foto.titulo);

    $("#modal-description").text(foto.descripcion);

    $("#modal-artist").text(foto.artista);

    $("#modal-license").text(foto.licencia);


    /* MOSTRAR MODAL */

    $("#image-modal")
        .addClass("open")
        .attr("aria-hidden", "false");

    $("body").addClass("menu-open");

});

    /* CERRAR MODAL */

    function cerrarModal() {

        $("#image-modal")
            .removeClass("open")
            .attr("aria-hidden", "true");

        $("body").removeClass("menu-open");

    }


    /* CERRAR AL PULSAR FUERA O EN LA CRUZ */

    $("#modal-close, .modal-backdrop").on("click", cerrarModal);


    /* CERRAR CON ESC */

    $(document).on("keydown", function (event) {

        if (event.key === "Escape" &&
            $("#image-modal").hasClass("open")) {

            cerrarModal();

        }

    });

});