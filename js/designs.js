(function () {
    const grid = document.getElementById("design-grid");
    const filterBar = document.getElementById("filter-bar");
    if (!grid || !filterBar) return;

    const CATEGORY_LABELS = {
        photography: "Photography",
        "mixed-media": "Mixed media",
        misc: "Miscellaneous",
    };

    let allProducts = [];

    function cardTemplate(product) {
        const categoryLabel = CATEGORY_LABELS[product.category] || product.category;
        const priceMarkup = product.comingSoon
            ? `<span class="price coming-soon">Coming soon</span>`
            : `<span class="price">$${product.price}</span>`;

        return `
            <article class="design-card" data-category="${product.category}">
                <img src="${product.image}" alt="${product.title}" loading="lazy">
                <div class="design-card-body">
                    <span class="tag">${categoryLabel}</span>
                    <h3>${product.title}</h3>
                    <p>${product.description}</p>
                    <div class="price-row">
                        ${priceMarkup}
                    </div>
                </div>
            </article>
        `;
    }

    function render(filter) {
        const visible =
            filter === "all" ? allProducts : allProducts.filter((p) => p.category === filter);

        if (visible.length === 0) {
            grid.innerHTML = `<p class="empty-state">No designs in this category yet — check back soon.</p>`;
            return;
        }
        grid.innerHTML = visible.map(cardTemplate).join("");
    }

    function setActiveChip(filter) {
        filterBar.querySelectorAll(".filter-chip").forEach((chip) => {
            chip.setAttribute("aria-pressed", String(chip.dataset.filter === filter));
        });
    }

    filterBar.addEventListener("click", (e) => {
        const chip = e.target.closest(".filter-chip");
        if (!chip) return;
        const filter = chip.dataset.filter;
        setActiveChip(filter);
        render(filter);

        const url = new URL(window.location);
        if (filter === "all") {
            url.searchParams.delete("category");
        } else {
            url.searchParams.set("category", filter);
        }
        history.replaceState(null, "", url);
    });

    async function loadProducts() {
        try {
            const manifestRes = await fetch("products/manifest.json");
            if (!manifestRes.ok) throw new Error("manifest fetch failed");
            const fileNames = await manifestRes.json();

            const products = await Promise.all(
                fileNames.map(async (fileName) => {
                    const res = await fetch(`products/${fileName}`);
                    if (!res.ok) return null;
                    return res.json();
                })
            );

            allProducts = products.filter(Boolean);

            const params = new URLSearchParams(window.location.search);
            const requestedCategory = params.get("category");
            const initialFilter =
                requestedCategory && CATEGORY_LABELS[requestedCategory] ? requestedCategory : "all";

            setActiveChip(initialFilter);
            render(initialFilter);
        } catch (err) {
            grid.innerHTML = `<p class="error-state">Couldn't load designs right now. Try refreshing the page.</p>`;
            console.error("Failed to load products:", err);
        }
    }

    loadProducts();
})();
