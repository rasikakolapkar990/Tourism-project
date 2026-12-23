
document.addEventListener("DOMContentLoaded", () => {

    const items = window.galleryItems || [];
    const grid = document.getElementById("galleryGrid");
    const box = document.getElementById("lightbox");

    if (!grid) return;

    // Display gallery images
    grid.innerHTML = items.map((item, i) => `
        <button class="gallery-tile" type="button" data-index="${i}">
            <img
                src="${item.file}"
                alt="${item.alt || item.title}"
                loading="lazy"
                onerror="this.style.display='none'"
            >
            <span class="gallery-caption">${item.title}</span>
        </button>
    `).join("");

    const img = document.getElementById("lightboxImage");
    const caption = document.getElementById("lightboxCaption");

    function close() {
        if (box) box.hidden = true;
    }

    // Open large image
    grid.querySelectorAll("[data-index]").forEach(btn => {

        btn.addEventListener("click", () => {

            const item = items[Number(btn.dataset.index)];

            img.src = item.file;
            img.alt = item.alt || item.title;

            caption.textContent = item.title;

            box.hidden = false;

            document.getElementById("lightboxClose").focus();
        });

    });

    document.getElementById("lightboxClose")
        ?.addEventListener("click", close);

    box?.addEventListener("click", e => {
        if (e.target === box) close();
    });

    document.addEventListener("keydown", e => {
        if (e.key === "Escape" && box && !box.hidden) {
            close();
        }
    });

});
