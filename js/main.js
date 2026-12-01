/* =====================================================
   The Odyssey - algemene JavaScript voor alle pagina's
   ===================================================== */

/*
 * Zet ONDERHOUD op true als de website in onderhoud is.
 * Dan wordt elke bezoeker van de homepagina doorgestuurd
 * naar de onderhoudspagina (unhappy scenario "Homepagina").
 */
const ONDERHOUD = false;

/*
 * Leest de testwaarde uit de URL, bijvoorbeeld:
 *   index.html?test=onderhoud  ->  "onderhoud"
 * Hiermee kun je de unhappy scenario's laten zien in de sprint review.
 */
function haalTestModus() {
    const parameters = new URLSearchParams(window.location.search);
    return parameters.get("test");
}

/*
 * Stuurt de bezoeker naar de onderhoudspagina als de site in onderhoud is.
 * paginaNaam wordt meegegeven zodat de onderhoudspagina de juiste melding toont.
 */
function controleerOnderhoud(paginaNaam) {
    if (ONDERHOUD || haalTestModus() === "onderhoud") {
        window.location.href = "onderhoud.html?pagina=" + paginaNaam;
    }
}

/*
 * Hamburgermenu op mobiel: openen en sluiten met de knop.
 */
function startMenu() {
    const knop = document.querySelector(".menu-knop");
    const menu = document.querySelector(".menu");

    // Niet elke pagina heeft een menu (bijvoorbeeld de onderhoudspagina)
    if (!knop || !menu) {
        return;
    }

    knop.addEventListener("click", function () {
        menu.classList.toggle("open");
        // Voor schermlezers bijhouden of het menu open is
        const isOpen = menu.classList.contains("open");
        knop.setAttribute("aria-expanded", isOpen);
    });
}

/*
 * Zet het huidige jaar in de footer, zodat dit nooit verouderd is.
 */
function zetJaartal() {
    const jaar = document.querySelector(".jaar");
    if (jaar) {
        jaar.textContent = new Date().getFullYear();
    }
}

// Pas starten als de HTML helemaal is ingeladen
document.addEventListener("DOMContentLoaded", function () {
    startMenu();
    zetJaartal();
});
