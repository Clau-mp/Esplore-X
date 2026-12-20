const Planets_hero_data = {
    mercury:{
        title: "MERCURY",
        img: "media/img/mercurio-portada.webp",
        alt: "Mercury",
        colorVar: "--mercurio",
        introPrefix: "EXPLORE ",
        introHighlight: "MERCURY",
        intro: "MERCURY IS THE SMALLEST PLANET IN OUR SOLAR SYSTEM AND THE CLOSEST TO THE SUN, WITH A CRATERED, ROCKY SURFACE SHAPED BY EXTREME TEMPERATURE SWINGS AND NO SUBSTANTIAL ATMOSPHERE TO RETAIN HEAT. ITS RAPID ORBIT AND ENORMOUS IRON CORE MAKE IT ONE OF THE MOST DENSE AND EXTREME WORLDS WE KNOW."
    },
    venus:{
        title: "VENUS",
        img: "media/img/venus-portada.webp",
        alt: "Venus",
        colorVar: "--venus",
        introPrefix: "EXPLORE ",
        introHighlight: "VENUS",
        intro: "VENUS IS THE SECOND PLANET FROM THE SUN AND THE HOTTEST WORLD IN THE SOLAR SYSTEM, SHROUDED IN DENSE SULFURIC ACID CLOUDS THAT TRAP HEAT IN A RUNAWAY GREENHOUSE ATMOSPHERE. BENEATH ITS PERPETUAL HAZE LIE VOLCANIC PLAINS, CRUSHING SURFACE PRESSURE, AND A SLOW, BACKWARD ROTATION."

    },
    earth:{
        title: "EARTH",
        img: "media/img/tierra-portada.webp",
        alt: "Earth",
        colorVar: "--tierra",
        introPrefix: "EXPLORE ",
        introHighlight: "EARTH",
        intro: "EARTH IS THE THIRD PLANET FROM THE SUN, THE FIFTH LARGEST IN THE SOLAR SYSTEM, AND THE ONLY ASTRONOMICAL OBJECT KNOWN TO HARBOR LIQUID WATER OCEANS AND COMPLEX LIFE. PROTECTED BY A DYNAMIC MAGNETIC FIELD AND A NITROGEN-OXYGEN ATMOSPHERE, IT REMAINS OUR BENCHMARK FOR HABITABILITY."

    },
    mars:{
        title: "MARS",
        img: "media/img/marte-portada.webp",
        alt: "Mars",
        colorVar: "--marte",
        introPrefix: "EXPLORE ",
        introHighlight: "MARS",
        intro: "MARS IS THE FOURTH PLANET FROM THE SUN, A COLD DESERT WORLD DEFINED BY IRON-RICH DUST, TOWERING VOLCANOES, ANCIENT RIVER VALLEYS, AND POLAR ICE CAPS THAT HINT AT A WETTER PAST. IT CONTINUES TO LEAD HUMAN EXPLORATION AS THE PRIME CANDIDATE FOR PAST MICROBIAL LIFE."

    },
    jupiter:{
        title: "JUPITER",
        img: "media/img/jupiter-portada.webp",
        alt: "Jupiter",
        colorVar: "--jupiter",
        introPrefix: "EXPLORE ",
        introHighlight: "JUPITER",
        intro: "JUPITER IS THE FIFTH PLANET FROM THE SUN AND THE LARGEST IN OUR SOLAR SYSTEM, A MASSIVE GAS GIANT DOMINATED BY SWIRLING AMMONIA CLOUDS, INTENSE MAGNETIC FIELDS, AND THE CENTURIES-OLD GREAT RED SPOT. ITS GRAVITY SHAPES A MINIATURE SYSTEM OF MOONS, INCLUDING OCEAN-BEARING EUROPA."

    },
    saturn:{
        title: "SATURN",
        img: "media/img/saturno-portada.webp",
        alt: "Saturn",
        colorVar: "--saturno",
        introPrefix: "EXPLORE ",
        introHighlight: "SATURN",
        intro: "SATURN IS THE SIXTH PLANET FROM THE SUN AND THE SECOND LARGEST GAS GIANT, INSTANTLY RECOGNIZABLE FOR ITS VAST, INTRICATE SYSTEM OF ICY RINGS AND DOZENS OF DIVERSE MOONS. FROM METHANE LAKES ON TITAN TO GEYSERS ON ENCELADUS, IT OFFERS SOME OF THE RICHEST TARGETS IN PLANETARY SCIENCE."

    },
    uranus:{
        title: "URANUS",
        img: "media/img/urano-portada.webp",
        alt: "Uranus",
        colorVar: "--urano",
        introPrefix: "EXPLORE ",
        introHighlight: "URANUS",
        intro: "URANUS IS THE SEVENTH PLANET FROM THE SUN, A PALE CYAN ICE GIANT THAT ROTATES NEARLY ON ITS SIDE, CREATING EXTREME SEASONAL CYCLES ACROSS ITS FRIGID METHANE-RICH ATMOSPHERE. FAINT RINGS AND A TILTED MAGNETIC FIELD GIVE IT A QUIET, UNUSUAL CHARACTER."

    },
    neptune:{
        title: "NEPTUNE",
        img: "media/img/neptuno-portada.webp",
        alt: "Neptune",
        colorVar: "--neptuno",
        introPrefix: "EXPLORE ",
        introHighlight: "NEPTUNE",
        intro: "NEPTUNE IS THE EIGHTH AND MOST DISTANT PLANET FROM THE SUN, A DARK, DEEP-BLUE ICE GIANT WHIPPED BY SUPERSONIC WINDS AND MASSIVE STORMS IN THE OUTER REACHES OF THE SOLAR SYSTEM. CAPTURED ORBITAL DYNAMICS AND ITS ACTIVE MOON TRITON POINT TO A TURBULENT OUTER HISTORY."

    }

};

function getHeroPlanetInfo(){
    const parametros = new URLSearchParams(window.location.search);
    const planetaPlantilla = (parametros.get("planet") || "earth").toLowerCase().trim();
    return Object.prototype.hasOwnProperty.call(Planets_hero_data, planetaPlantilla) ? planetaPlantilla : "earth";
}
function setHeroIntroHeading($container, $accent, prefix, higlight){
    if (!$container.length || !$accent.length) return;
    const textNodes = $container.contents().filter(function (){
        return this.nodeType === Node.TEXT_NODE;
    });
    if (textNodes.length){
        textNodes.first()[0].nodeValue = prefix;
    } else{
        $container.prepend(document.createTextNode(prefix));
    }
    $accent.text(higlight);
}

function initPlanetHero(){
    const planet = getHeroPlanetInfo();
    const data = Planets_hero_data[planet];

    const $heroSection = $(".planets-hero");
    const $title = $("#hero-planet-title");
    const $image = $("#planet-hero-img");
    const $introTitle = $("#hero-planet-intro-title");
    const $introAccent = $("#hero-planet-accent");
    const $intro = $("#hero-planet-intro");

    $title.text(data.title);
    $intro.text(data.intro);

    setHeroIntroHeading($introTitle, $introAccent, data.introPrefix, data.introHighlight);

    if($image.length){
        $image.attr({
            src: data.img,
            alt: data.alt
        });
    }
    if ($heroSection.length && data.colorVar){
        $heroSection[0].style.setProperty("--planet-accent", `var(${data.colorVar})`);
    }
    $("html").attr("data-planet", planet);
    document.title = `${data.title} | Explore-X`;

    $(document).trigger("planet-hero:ready", {planet, data});

}
$(function(){
    initPlanetHero();
});