

import Celestial from "../node_modules/celestial-chart/build/celestial.mjs";

const sky = Celestial.display({
    container: "celestial-map",

    projection: "airy",

    geopos: [13.0827, 80.2707],
    follow: "zenith",

    datapath: "data/",

    interactive: true,
    form: false,
    controls: true,
    location: false,

    stars: {
        show: true,
        limit: 5.5
    },

    dsos: {
        show: true,
        limit: 6
    },

    constellations: {
    names: true,
    lines: true,
    bounds: false,
    boundStyle: {
        stroke: "#c084fc",
        width: 2,
        opacity: 1,
        dash: []
        }
    },

    planets: {
        show: true
    },

    mw: {
        show: true
    },

    horizon: {
        show: true
    }
});


async function loadConstellations() {
    const response = await fetch("data/constellation-info.json");
    const constellations = await response.json();

    const list = document.getElementById("constellation-list");
    const details = document.getElementById("constellation-details");

    constellations.forEach(function(constellation) {
        const button = document.createElement("button");

        button.textContent = constellation.name;
        button.classList.add("constellation-button");

       button.addEventListener("click", function() {
        document.querySelectorAll(".constellation-button").forEach(function(btn) {
        btn.classList.remove("active");
        });

        button.classList.add("active");

        sky.showConstellation(constellation.id);

        details.innerHTML = `
            <h3>${constellation.name}</h3>
            <p>${constellation.description}</p>
            <p>${constellation.hemisphere}</p>
            <a href="constellation.html?id=${constellation.id}">
                Explore full profile →
            </a>
        `;

    document.getElementById("sky").scrollIntoView({
        behavior: "smooth"
    });
});

        list.appendChild(button);
    });
}

loadConstellations();



