
document.addEventListener("DOMContentLoaded", () => {
    const places = window.destinationData || [];

    const search = document.getElementById("destinationSearch");
    const buttons = [...document.querySelectorAll(".filter-btn")];
    const grid = document.getElementById("destinationGrid");
    const count = document.getElementById("resultCount");
    const empty = document.getElementById("noResults");

    if (!search || !grid) return;

    let category = new URLSearchParams(location.search).get("category") || "all";

    if (!["all", "nature", "waterfall", "heritage", "adventure"].includes(category)) {
        category = "all";
    }

    function render() {
        const q = search.value.trim().toLowerCase();

        const results = places
            .filter(p =>
                (p.displayName || p.name).toLowerCase().includes(q) ||
                p.shortDescription.toLowerCase().includes(q)
            )
            .filter(p => category === "all" || p.category.includes(category));

        grid.innerHTML = results.map(p => `
            <article class="destination-card">

                <div class="card-visual">
                    <img src="${p.image || 'assets/images/hero.jpg'}"
                         alt="${p.displayName || p.name}"
                         onerror="this.style.display='none'">
                </div>

                <div class="destination-card-content">
                    <div class="card-tags">
                        ${p.category.map(c => `<span class="tag">${c}</span>`).join("")}
                    </div>

                    <h3>${p.displayName || p.name}</h3>
                    <p>${p.shortDescription}</p>

                    <a href="destination.html?id=${encodeURIComponent(p.id)}">
                        Explore more →
                    </a>
                </div>

            </article>
        `).join("");

        count.textContent = `${results.length} destinations found`;
        empty.hidden = results.length !== 0;

        buttons.forEach(b => {
            const active = b.dataset.category === category;
            b.classList.toggle("active", active);
            b.setAttribute("aria-pressed", String(active));
        });
    }

    search.addEventListener("input", render);

    buttons.forEach(b =>
        b.addEventListener("click", () => {
            category = b.dataset.category;
            render();
        })
    );

    render();
});
