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
    if (data.colorVar){
        $heroSection[0].style.setProperty("--planet-accent", `var(${data.colorVar})`);
        $(".planets-about").css("--planet-accent", `var(${data.colorVar})`);
    }
    $("html").attr("data-planet", planet);
    document.title = `${data.title} | Explore-X`;

    $(document).trigger("planet-hero:ready", {planet, data});

}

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
    mars: {
        description: "Named by the ancient Romans for their god of war because its iron-rich dust evokes blood, Mars is the most thoroughly explored planet beyond Earth. Spacecraft and rovers have uncovered ancient river valleys, lakebeds, and water-altered minerals showing that the Red Planet was once much warmer and wetter under a thicker atmosphere. Today, scientists search its rocks for signs of ancient microbial life rather than thriving modern ecosystems.",
        globeImg:"media/img/marte-holograma.webp",
        globeAlt: "Mars hologram",
        callouts: [
            {
                title: "STRUCTURE",
                text: "Mars consists of a dense iron, nickel, and sulfur core surrounded by a rocky mantle and a crust rich in iron, magnesium, aluminum, calcium, and potassium, retaining patches of ancient crustal magnetism.",
            },
            {
                title: "SURFACE",
                text: "Oxidized iron gives the regolith and dust its rust-red hue across a varied terrain featuring Valles Marineris, the colossal volcano Olympus Mons, polar water-ice caps, and seasonal briny flows.",
            },
            {
                title: "ATMOSPHERE AND MAGNETOSPHERE",
                text: "A thin carbon-dioxide atmosphere lets heat escape rapidly, offers minimal protection from impacts, and fuels regional or global dust storms beneath a hazy reddish sky.",
            }
        ],
        quote: "RUSTED CANYONS, VOLCANOES, AND TWO SMALL MOONS",
        footerCopy: "Mars is orbited by two small, potato-shaped moons—Phobos and Deimos—has no rings today, and combines an Earth-like tilt with an elongated path that makes its seasons uneven. Ancient river valleys, deltas, and minerals point to a much wetter past, which is why missions continue probing its soil and ice for signs of ancient life.",
    },
    jupiter: {
        description: "Named for the king of the ancient Roman gods, Jupiter gathered most of the material left over after the Sun formed, accumulating more than twice the mass of all other planets combined. It contains the same primary ingredients as a star without growing massive enough to ignite. While Jupiter itself is far too extreme and volatile for life, its icy moons—particularly Europa, which hides a subsurface ocean—rank among the top targets in the search for habitability.",
        globeImg:"media/img/jupiter-holograma.webp",
        globeAlt: "Jupiter hologram",
        callouts: [
            {
                title: "STRUCTURE",
                text: "Composed mostly of hydrogen and helium, Jupiter compresses gas into a vast liquid metallic-hydrogen ocean that acts as an electrical dynamo around a large, partially dissolved 'fuzzy' core.",
            },
            {
                title: "SURFACE",
                text: "As a gas giant, Jupiter has no solid surface to land on—only progressively denser, hotter layers of swirling gas and fluid that would crush and vaporize any descending probe.",
            },
            {
                title: "ATMOSPHERE AND MAGNETOSPHERE",
                text: "Ammonia and water clouds form counter-flowing belts and zones, polar cyclone polygons, and the centuries-old Great Red Spot, all inside an enormous magnetosphere that generates intense radiation belts and brilliant aurorae.",
            }
        ],
        quote: "A COLOSSAL DYNAMO WITH MOONS AND FAINT RINGS",
        footerCopy: "Jupiter is circled by a faint, dust-fed ring system and dozens of moons led by the Galilean satellites—volcanic Io, ocean-bearing Europa, giant Ganymede, and ancient Callisto. Its rapid spin, deep metallic-hydrogen interior, and intense radiation belts turn the Jovian system into a miniature planetary laboratory.",
    },
    saturn: {
        description: "The farthest planet easily visible to the unaided human eye, Saturn takes its name from the Roman god of agriculture and wealth. Like Jupiter, it is a massive ball of hydrogen and helium whose extreme internal pressures make the planet itself inhospitable to life. Yet its diverse family of moons—including geyser-spewing Enceladus and haze-shrouded, methane-lake-dotted Titan—makes the Saturnian system one of the richest frontiers in planetary science.",
        globeImg:"media/img/saturno-holograma.webp",
        globeAlt: "Saturn hologram",
        callouts: [
            {
                title: "STRUCTURE",
                text: "An iron-nickel and rocky core sits beneath liquid metallic hydrogen and outer hydrogen layers, giving Saturn an average density lower than water.",
            },
            {
                title: "SURFACE",
                text: "Lacking any true solid ground, Saturn transitions continuously from upper cloud decks into super-pressurized swirling fluids deep within its interior.",
            },
            {
                title: "ATMOSPHERE AND MAGNETOSPHERE",
                text: "Subtle yellow-gold bands, fierce equatorial jet streams, a persistent six-sided polar vortex, and a powerful magnetosphere shape its weather and non-solar-driven aurorae.",
            }
        ],
        quote: "BROAD ICY RINGS AND A VAST SATELLITE FAMILY",
        footerCopy: "Saturn's main rings are paper-thin sheets of ice and rock sculpted by orbital resonances and gaps like the Cassini Division, accompanied by a massive collection of confirmed moons. From geyser-active Enceladus to haze-draped Titan, the Saturnian system holds some of the most compelling targets for studying moons with subsurface oceans.",
    },
    uranus: {
        description: "Discovered in 1781 with a telescope and named for the Greek god of the sky, Uranus was the first planet found beyond the worlds known since antiquity. It is a cold, windy ice giant whose extreme axial tilt—nearly perpendicular to its orbital plane, likely from an ancient giant impact—produces decades-long seasons of continuous sunlight or darkness at each pole. Its volatile, high-pressure environment is far too extreme for life as we know it.",
        globeImg:"media/img/urano-holograma.webp",
        globeAlt: "Uranus hologram",
        callouts: [
            {
                title: "STRUCTURE",
                text: "More than four-fifths of Uranus's mass is a hot, dense fluid of water, methane, and ammonia ices surrounding a small rocky core, making it the second least dense planet.",
            },
            {
                title: "SURFACE",
                text: "With no solid crust, Uranus consists of swirling fluids and deep, high-pressure layers where no spacecraft could land or pass intact.",
            },
            {
                title: "ATMOSPHERE AND MAGNETOSPHERE",
                text: "Hydrogen, helium, and red-absorbing methane create its pale blue-green color, paired with fast winds and a heavily tilted, off-center magnetic field twisted into a corkscrew tail.",
            }
        ],
        quote: "SIDEWAYS ROTATION AND NARROW OUTER RINGS",
        footerCopy: "Uranus rotates in retrograde like Venus, is encircled by two sets of narrow, dark and dusty rings, and hosts moons uniquely named after characters from Shakespeare and Alexander Pope. Its extreme sideways tilt drives decades-long polar seasons while a lopsided, corkscrewed magnetosphere sweeps across the outer solar system.",
    },
    neptune: {
        description: "Neptune is the eighth and most distant planet—a dark, cold ice giant lashed by the fastest winds in the solar system.",
        globeImg:"media/img/neptuno-holograma.webp",
        globeAlt: "Neptune hologram",
        callouts: [
            {
                title: "STRUCTURE",
                text: "Like Uranus, Neptune is an ice giant composed mainly of a hot, dense fluid of water, methane, and ammonia above a heavier Earth-mass rocky core, making it the densest giant planet.",
            },
            {
                title: "SURFACE",
                text: "There is no solid surface—its deep hydrogen, helium, and methane atmosphere merges gradually into melted ices and high-pressure fluid layers.",
            },
            {
                title: "ATMOSPHERE AND MAGNETOSPHERE",
                text: "Methane lends a vivid blue tint while supersonic winds whip frozen methane clouds and transient dark storms across the globe inside a sharply tilted magnetic field.",
            }
        ],
        quote: "CLUMPED RING ARCS AND A CAPTURED GIANT MOON",
        footerCopy: "Neptune features five main rings with mysterious dust arcs stabilized by inner moons, alongside retrograde, geyser-active Triton and a distant orbit that periodically places it outside Pluto's path. Even in dim twilight far from the Sun, internal heat powers fierce storms and shifting atmospheric bands across its icy depths.",
    },
};

(function($){
    function getPlanetKey(planet){
        if (!planet) return "earth";
        return String(planet).trim().toLocaleLowerCase();
    }
    function resultAboutData(planetKey){
        if(typeof Planets_about_data === "undefined") return null;
        return Planets_about_data[planetKey] || Planets_about_data.earth || null;
    }
    function initPlanetAbout(planet, heroData){
        const key = getPlanetKey(planet);
        const data = resultAboutData(key);
        if (!data) return;
        $("#planet-about-description").text(data.description || "");
        
        const $globe= $("#about-globe-img");
        if ($globe.length && data.globeImg){
            const fallbackAlt = (heroData && heroData.title) || key;
            $globe.attr({
                src: data.globeImg,
                alt: data.globeAlt || `${fallbackAlt} hologram`
            });
        }
        const callouts = Array.isArray(data.callouts) ? data.callouts : [];
        for (let i = 0; i < 3; i += 1){
            const item = callouts[i] || {};
            const idx = i + 1;
            $(`#about-callouts-title-${idx}`).text(item.title || "");
            $(`#about-callouts-text-${idx}`).text(item.text || "")
        }

        $("#about-quote").text(data.quote || "");
        $("#about-footer-copy").text(data.footerCopy || "");
    }
    $(document).on("planet-hero:ready", function(_event, payload){
        if (!payload || !payload.planet) return;
        initPlanetAbout(payload.planet , payload.data || {});
    });
    
})(jQuery);

$(function(){
    initPlanetHero();
});

// Carrusel

(function($){
    const Valid_img = /\.(jpe?g|png|webp)$/i;

    function renderPhotos($track, urls){
        $track.empty();

        const bucle = [...urls, ...urls];
        const fragment = document.createDocumentFragment();

        bucle.forEach((src) => {
            const card = document.createElement("div");
            card.className = "planets-gallery-carrusel-item";

            const img = document.createElement("img");
            img.src = src;
            img.alt = "";
            img.loading = "lazy";
            img.decoding = "async";

            card.appendChild(img);
            fragment.appendChild(card);
        });
        $track[0].appendChild(fragment);
    }

    async function  cargarCarruselPlaneta(planet, heroData) {
        const key = String(planet || "earth").toLowerCase().trim();
        const trackGalery = $("#planets-gallery-carrusel-track");

        if(!trackGalery.length) return;
        
        const ask = `filetype:bitmap (space) ${key}`;
        const url = "https://commons.wikimedia.org/w/api.php" + "?action=query&format=json&origin=*" + "&generator=search&gsrnamespace=6&gsrlimit=14" + `&gsrsearch=${encodeURIComponent(ask)}` + "&prop=imageinfo&iiprop=url&iiurlwidth=800";

        try{
            const res = await fetch(url);
            if(!res.ok) throw new Error(`HTTP ${res.status}`);
            const data = await res.json();
            const pages = data?.query?.pages ? Object.values(data.query.pages) : [];

            const urls = [...new Set(
                pages
                .map((p) => p?.imageinfo?.[0]?.thumburl || p?.imageinfo?.[0]?.url)
                .filter((src) => src && Valid_img.test(src.split("?")[0]))
            )];
            if (!urls.length){
                trackGalery.empty(); return
            }
            while (urls.length < 4){
                urls.push(urls[urls.length % urls.length]);
            }
            renderPhotos(trackGalery, urls);
        } catch (_err){
            trackGalery.empty();
        }
    }
    $(document).on("planet-hero:ready", function (_event, payload){
        if (!payload || !payload.planet) return;
        cargarCarruselPlaneta(payload.planet, payload.data || {});
    });
})(jQuery);

/* DATOS DE LOS PLANETAS */

const planetData = {

    mercury: {
        radius: "2,439",
        gravity: "3.70",
        temperature: "167",
        orbit: "88",
        orbitUnit: "DAYS",
        moons: "0",
        position: "01",
        color: "--mercurio"
    },

    venus: {
        radius: "6,052",
        gravity: "8.87",
        temperature: "464",
        orbit: "225",
        orbitUnit: "DAYS",
        moons: "0",
        position: "02",
        color: "--venus"
    },

    earth: {
        radius: "6,371",
        gravity: "9.80",
        temperature: "15",
        orbit: "365",
        orbitUnit: "DAYS",
        moons: "1",
        position: "03",
        color: "--tierra"
    },

    mars: {
        radius: "3,390",
        gravity: "3.71",
        temperature: "-65",
        orbit: "687",
        orbitUnit: "DAYS",
        moons: "2",
        position: "04",
        color: "--marte"
    },

    jupiter: {
        radius: "69,911",
        gravity: "24.79",
        temperature: "-110",
        orbit: "11.86",
        orbitUnit: "YEARS",
        moons: "115",
        position: "05",
        color: "--jupiter"
    },

    saturn: {
        radius: "58,232",
        gravity: "10.44",
        temperature: "-140",
        orbit: "29.45",
        orbitUnit: "YEARS",
        moons: "293",
        position: "06",
        color: "--saturno"
    },

    uranus: {
        radius: "25,362",
        gravity: "8.87",
        temperature: "-195",
        orbit: "84",
        orbitUnit: "YEARS",
        moons: "29",
        position: "07",
        color: "--urano"
    },

    neptune: {
        radius: "24,622",
        gravity: "11.15",
        temperature: "-200",
        orbit: "164.79",
        orbitUnit: "YEARS",
        moons: "16",
        position: "08",
        color: "--neptuno"
    }

};


/* MOSTRAR DATOS DEL PLANETA */

function showPlanetData() {

    const section = document.querySelector(".planet-data");

    if (!section) return;


    /* OBTENER PLANETA DESDE LA URL */

    const parameters = new URLSearchParams(window.location.search);

    let planet = (parameters.get("planet") || "earth")
        .toLowerCase()
        .trim();


    /* COMPROBAR QUE EL PLANETA EXISTE */

    if (!Object.hasOwn(planetData, planet)) {

        planet = "earth";

    }

    const data = planetData[planet];


    /* ACTUALIZAR COLOR */

    section.style.setProperty("--data-color", `var(${data.color})`);


    /* ACTUALIZAR DATOS */

    document.querySelector("#data-radius").textContent = data.radius;

    document.querySelector("#data-gravity").textContent = data.gravity;

    document.querySelector("#data-temperature").textContent = data.temperature;

    document.querySelector("#data-orbit").textContent = data.orbit;

    document.querySelector("#data-orbit-unit").textContent = data.orbitUnit;

    document.querySelector("#data-moons").textContent = data.moons;

    document.querySelector("#data-position").textContent = data.position;

}

$(function (){
    if (typeof AOS !== "undefined"){
        AOS.init({
            once: true,
            duration: 650,
            offset:40

        });
    }
    initPlanetHero();
    showPlanetData();
});
$(document).on("planet-hero:ready", function(){
    if(typeof AOS === "undefined") return;
    requestAnimationFrame(function(){
        AOS.refreshHard();
    });
});