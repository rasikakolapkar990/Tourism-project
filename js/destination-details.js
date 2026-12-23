
document.addEventListener("DOMContentLoaded", () => {
    const places = window.destinationData || [];
    const id = new URLSearchParams(location.search).get("id");
    const place = places.find(p => p.id === id);

    const set = (key, value) => {
        const el = document.getElementById(key);
        if (el) el.textContent = value;
    };

    if (!place) {
        set("destinationName", "Destination Not Found");
        set("destinationDescription", "Please choose a destination from the Explore page.");
        set("aboutHeading", "We couldn't find that place");
        set("destinationAbout", "Return to the destination collection and select a place.");

        const add = document.getElementById("addToTrip");
        if (add) add.hidden = true;
        return;
    }

    const name = place.displayName || place.name;

    set("destinationName", name);
    set("destinationDescription", place.shortDescription);
    set("aboutHeading", `Discover ${name}`);
    set("destinationAbout", place.shortDescription);
    set("destinationCategory", place.category.join(", "));
    set("verificationStatus", place.verificationStatus.replaceAll("-", " "));

    document.title = `${name} | Explore Maharashtra`;

    // Display destination photo
    const destinationImage = document.getElementById("destinationImage");

    if (destinationImage && place.image) {
        destinationImage.src = place.image;
        destinationImage.alt = name;
    }

    const add = document.getElementById("addToTrip");

    add?.addEventListener("click", () => {
        const key = "exploreMaharashtraTrip";
        let trip = [];

        try {
            trip = JSON.parse(localStorage.getItem(key) || "[]");
            if (!Array.isArray(trip)) trip = [];
        } catch {
            trip = [];
        }

        if (!trip.includes(place.id)) {
            trip.push(place.id);
            localStorage.setItem(key, JSON.stringify(trip));
            add.textContent = "✓ Added to my trip";
        } else {
            add.textContent = "Already in your trip";
        }
    });
});
