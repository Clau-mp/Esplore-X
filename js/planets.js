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

const Planets_about_data = {
    mercury: {
        description: "Named for the swiftest of the ancient Roman gods, Mercury is only slightly larger than Earth's Moon and has no true atmosphere to moderate its climate. Because it sits so close to the Sun, daytime surface conditions are scorching, while nights plunge into deep freeze without an insulating blanket of air. Its environment is far too harsh and radiation-heavy for life as we know it, yet it holds intriguing hints of water ice trapped inside permanently shadowed polar craters.",
        globeImg:"media/img/mercurio-holograma.webp",
        globeAlt: "Mercury hologram",
        callouts: [
            {
                title: "STRUCTURE",
                text: "Mercury is the second densest planet after Earth, built around an oversized metallic core—likely partly molten—wrapped in a comparatively thin rocky mantle and crust.",
            },
            {
                title: "SURFACE",
                text: "Scarred by ancient asteroid and comet collisions, its greyish-brown terrain mixes vast smooth plains, giant impact basins like Caloris, bright crater rays, and towering cliffs formed as the interior cooled and shrank.",
            },
            {
                title: "ATMOSPHERE AND MAGNETOSPHERE",
                text: "Instead of a conventional atmosphere, it carries a fragile exosphere of atoms blasted off the surface by solar wind and micrometeoroids, alongside an offset magnetic field that channels solar plasma into magnetic tornadoes.",
            }
        ],
        quote: "AN ANCIENT WORLD OF SCARS AND EXTREME SWINGS",
        footerCopy: "Mercury has no moons or rings, spins almost upright with virtually no seasons, and follows an egg-shaped orbit that shifts how the Sun appears across its sky. Surface conditions swing wildly between scorching daylight and freezing nights, while permanently shadowed craters near the poles preserve tantalizing hints of water ice amid a harsh radiation environment.",
    },
    venus: {
        description: "Named for the ancient Roman goddess of love and beauty—the only planet named after a female deity—Venus is often called Earth's twin because of its comparable size and rocky structure. Beneath its serene, bright appearance in our sky, however, lies a hostile world shaped by a runaway greenhouse effect and relentless volcanism. While its surface is far too hot and pressurized for life, scientists still study its high cloud decks—where temperatures and pressures are milder—to understand its vanished water and volatile history.",
        globeImg:"media/img/venus-holograma.webp",
        globeAlt: "Venus hologram",
        callouts: [
            {
                title: "STRUCTURE",
                text: "Venus shares a terrestrial interior layout similar to Earth's, featuring a central metallic core, a rocky mantle, and a solid crust.",
            },
            {
                title: "SURFACE",
                text: "Hidden beneath opaque clouds, the landscape is dominated by volcanic plains, deformed mountain belts, and widespread volcanic features reshaped over time.",
            },
            {
                title: "ATMOSPHERE AND MAGNETOSPHERE",
                text: "A suffocatingly dense carbon-dioxide atmosphere topped by sulfuric-acid clouds traps heat intensely, whipped around the planet by hurricane-force upper winds and dark ultraviolet-absorbing streaks.",
            }
        ],
        quote: "A SISTER WORLD LOCKED IN A RUNAWAY GREENHOUSE",
        footerCopy: "Venus spins slowly backward compared with most planets, has no moons or rings, and cycles through Moon-like phases as it moves between Earth and the Sun. Beneath its bright, serene appearance lies a crushing atmosphere and volcanic terrain that still raise major questions about how this rocky twin lost its water and evolved so differently.",
    },
    earth: {
        description: "Unlike every other planet in the solar system, Earth's English name comes from Old English and Germanic roots simply meaning 'the ground' It is the largest of the four rocky inner planets and the only one sustaining stable liquid water on its surface. Hospitable temperatures, a balanced chemical mix, and vast global oceans allowed life to emerge billions of years ago, forming an interconnected system of atmosphere, oceans, ice, and land that continues to evolve.",
        globeImg:"media/img/tierra-holograma.webp",
        globeAlt: "Earth hologram",
        callouts: [
            {
                title: "STRUCTURE",
                text: "Earth is organized into four primary layers: a solid iron-nickel inner core, a fluid metallic outer core, a thick viscous mantle of molten rock, and a relatively thin continental and oceanic crust.",
            },
            {
                title: "SURFACE",
                text: "Its lithosphere is broken into shifting tectonic plates that build mountains, trigger earthquakes, and drive volcanism, while a global ocean covers most of the crust and hides the planet's longest mountain ranges.",
            },
            {
                title: "ATMOSPHERE AND MAGNETOSPHERE",
                text: "A nitrogen-oxygen atmosphere regulates climate, filters harmful solar radiation, and burns up incoming meteoroids, while a core-driven magnetic field deflects solar wind and sparks polar aurorae.",
            }
        ],
        quote: "A DYNAMIC OCEAN WORLD WITH A STEADY COMPANION",
        footerCopy: "Earth is the only planet with a single moon—a collision-born body that stabilizes our axial tilt and helps moderate long-term climate—and has no rings, though it occasionally captures temporary asteroid visitors. Its active geology, liquid oceans, and protective magnetic shield work together to keep surface conditions habitable over deep time.",
    },
    earth: {
        description: "",
        globeImg:"media/img/tierra-holograma.webp",
        globeAlt: "Earth hologram",
        callouts: [
            {
                title: "STRUCTURE",
                text: "",
            },
            {
                title: "SURFACE",
                text: "",
            },
            {
                title: "ATMOSPHERE AND MAGNETOSPHERE",
                text: "",
            }
        ],
        quote: "",
        footerCopy: "",
    },
    earth: {
        description: "",
        globeImg:"media/img/tierra-holograma.webp",
        globeAlt: "Earth hologram",
        callouts: [
            {
                title: "STRUCTURE",
                text: "",
            },
            {
                title: "SURFACE",
                text: "",
            },
            {
                title: "ATMOSPHERE AND MAGNETOSPHERE",
                text: "",
            }
        ],
        quote: "",
        footerCopy: "",
    },
    earth: {
        description: "",
        globeImg:"media/img/tierra-holograma.webp",
        globeAlt: "Earth hologram",
        callouts: [
            {
                title: "STRUCTURE",
                text: "",
            },
            {
                title: "SURFACE",
                text: "",
            },
            {
                title: "ATMOSPHERE AND MAGNETOSPHERE",
                text: "",
            }
        ],
        quote: "",
        footerCopy: "",
    },
    earth: {
        description: "",
        globeImg:"media/img/tierra-holograma.webp",
        globeAlt: "Earth hologram",
        callouts: [
            {
                title: "STRUCTURE",
                text: "",
            },
            {
                title: "SURFACE",
                text: "",
            },
            {
                title: "ATMOSPHERE AND MAGNETOSPHERE",
                text: "",
            }
        ],
        quote: "",
        footerCopy: "",
    },
    earth: {
        description: "",
        globeImg:"media/img/tierra-holograma.webp",
        globeAlt: "Earth hologram",
        callouts: [
            {
                title: "STRUCTURE",
                text: "",
            },
            {
                title: "SURFACE",
                text: "",
            },
            {
                title: "ATMOSPHERE AND MAGNETOSPHERE",
                text: "",
            }
        ],
        quote: "",
        footerCopy: "",
    },
}

$(".planet-title").toggleClass(
            "long-title",
            data.name.length >= 7
        );