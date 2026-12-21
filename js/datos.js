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


/* INICIALIZAR DATOS */

showPlanetData();