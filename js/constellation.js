
async function loadConstellation() {
    const parameters = new URLSearchParams(window.location.search);
    const constellationId = parameters.get("id");

    const response = await fetch("data/constellation-info.json");
    const constellations = await response.json();

    const constellation = constellations.find(function(item) {
        return item.id === constellationId;
    });

    if (!constellation) {
        document.getElementById("profile-name").textContent = "Constellation not found";
        return;
    }

    document.getElementById("profile-symbol").textContent =
        constellation.symbol || "✦";

    document.getElementById("profile-name").textContent =
        constellation.name;

    document.getElementById("profile-description").textContent =
        constellation.description + " | " + constellation.hemisphere;

    document.getElementById("profile-overview").textContent =
        constellation.overview || "Detailed information will be added soon.";

    // Astronomy section
    const astronomy = constellation.astronomy;
    const astronomyContent = document.getElementById("astronomy-content");

    if (astronomy) {
        astronomyContent.innerHTML = `
            <p><strong>Constellation family:</strong> ${astronomy.family}</p>
            <p><strong>Area:</strong> ${astronomy.area}</p>
            <p><strong>Brightest star:</strong> ${astronomy.brightestStar}</p>

            <p><strong>Notable stars:</strong></p>
            <ul>
                ${astronomy.notableStars.map(function(star) {
                    return `<li>${star}</li>`;
                }).join("")}
            </ul>

            <p><strong>Did you know?</strong> ${astronomy.interestingFact}</p>
        `;
    } else {
        astronomyContent.textContent = "Astronomical information coming soon.";
    }

    // Mythology section
    const mythology = constellation.mythology;
    const mythologyContent = document.getElementById("mythology-content");

    if (mythology) {
        mythologyContent.innerHTML = `
            <p><strong>Origin:</strong> ${mythology.origin}</p>
            <p>${mythology.story}</p>
        `;
    } else {
        mythologyContent.textContent = "Mythological information coming soon.";
    }

    // Legends and lore section
    const lore = constellation.lore;
    const loreContent = document.getElementById("lore-content");

    if (lore) {
        loreContent.innerHTML = lore.cultures.map(function(culture) {
            return `
                <p><strong>${culture.name}</strong></p>
                <p>${culture.story}</p>
            `;
        }).join("");
    } else {
        loreContent.textContent = "More cultural stories coming soon.";
    }
}

loadConstellation();
