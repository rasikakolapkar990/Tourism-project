
document.addEventListener("DOMContentLoaded", () => {

    const places = (window.destinationData || [])
        .filter(p => p.category.includes("heritage"));

    const grid = document.getElementById("heritageGrid");
    const empty = document.getElementById("heritageEmpty");

    if (!grid) return;

    grid.innerHTML = places.map(p => `
        <article class="destination-card">

            <div class="card-visual">
                <img
                    src="${p.image || 'assets/images/hero.jpg'}"
                    alt="${p.displayName || p.name}"
                    loading="lazy"
                    onerror="this.style.display='none'"
                >
            </div>

            <div class="destination-card-content">

                <div class="card-tags">
                    <span class="tag">Heritage</span>
                    <span class="tag">
                        ${p.verificationStatus.replaceAll("-", " ")}
                    </span>
                </div>

                <h3>${p.displayName || p.name}</h3>

                <p>${p.shortDescription}</p>

                <a href="destination.html?id=${encodeURIComponent(p.id)}">
                    Read more →
                </a>

            </div>

        </article>
    `).join("");

    if (empty) {
        empty.hidden = places.length > 0;
    }

});
