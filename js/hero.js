(function () {
    const heroImage = document.getElementById("hero-image");
    if (!heroImage) return;

    function updateHero(theme) {
        const src = theme === "dark" ? heroImage.dataset.darkSrc : heroImage.dataset.lightSrc;
        if (src && heroImage.getAttribute("src") !== src) {
            heroImage.setAttribute("src", src);
        }
    }

    document.documentElement.addEventListener("themechange", (e) => {
        updateHero(e.detail.theme);
    });
    
    updateHero(document.documentElement.dataset.theme);
})();
