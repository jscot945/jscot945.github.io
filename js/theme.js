(function () {
    const root = document.documentElement;
    const themeToggle = document.getElementById("theme-toggle");

    function applyTheme(theme) {
        root.dataset.theme = theme;
        if (themeToggle) {
            const isDark = theme === "dark";
            themeToggle.textContent = isDark ? "◑" : "◐";
            themeToggle.setAttribute(
                "aria-label",
                isDark ? "Switch to light theme" : "Switch to dark theme"
            );
        }
        root.dispatchEvent(new CustomEvent("themechange", { detail: { theme } }));
    }

    const savedTheme = localStorage.getItem("theme");
    const initialTheme =
        savedTheme || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    applyTheme(initialTheme);

    if (themeToggle) {
        themeToggle.addEventListener("click", () => {
            const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
            applyTheme(nextTheme);
            localStorage.setItem("theme", nextTheme);
        });
    }
})();

//
//    the thing that makes the url not say ".html" 
//

(function () {
    var path = location.pathname;
    if (/\.html$/.test(path)) {
        var clean = path.endsWith("/index.html")
            ? path.slice(0, -("index.html".length))
            : path.slice(0, -(".html".length));
        history.replaceState(null, "", clean + location.search + location.hash);
    }
})();
