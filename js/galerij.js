/* =====================================================
   Galerij: afbeelding vergroten (lightbox) en
   placeholder tonen als een afbeelding niet laadt.
   ===================================================== */

const PLACEHOLDER_TEKST = "Deze afbeelding is momenteel niet beschikbaar.";

const lightbox = document.getElementById("lightbox");
const lightboxAfbeelding = document.getElementById("lightbox-afbeelding");
const lightboxTekst = document.getElementById("lightbox-tekst");
const sluitKnop = document.querySelector(".lightbox-sluiten");
const items = document.querySelectorAll(".galerij-item");

/*
 * Unhappy scenario: een afbeelding kan niet worden geladen.
 * We vervangen de afbeelding dan door een placeholder met een melding.
 */
function toonPlaceholder(item) {
    item.classList.add("niet-beschikbaar");
    item.innerHTML = '<div class="placeholder">' + PLACEHOLDER_TEKST + "</div>";
}

/*
 * Opent de lightbox met de afbeelding en het onderschrift van het aangeklikte item.
 */
function openLightbox(item) {
    const afbeelding = item.querySelector("img");
    const onderschrift = item.querySelector("figcaption");

    lightboxAfbeelding.src = afbeelding.src;
    lightboxAfbeelding.alt = afbeelding.alt;
    lightboxTekst.textContent = onderschrift ? onderschrift.textContent : "";
    lightbox.hidden = false;
    sluitKnop.focus();
}

function sluitLightbox() {
    lightbox.hidden = true;
}

// Voor elke afbeelding in de galerij
items.forEach(function (item) {
    const afbeelding = item.querySelector("img");

    // Testmodus (galerij.html?test=fout): doen alsof de afbeeldingen niet laden
    if (haalTestModus() === "fout") {
        afbeelding.src = "img/bestaat-niet.jpg";
    }

    // Als de afbeelding niet kan laden -> placeholder
    afbeelding.addEventListener("error", function () {
        toonPlaceholder(item);
    });

    // Klikken op een afbeelding -> vergroot tonen
    item.addEventListener("click", function () {
        if (!item.classList.contains("niet-beschikbaar")) {
            openLightbox(item);
        }
    });

    // Ook met het toetsenbord te bedienen (Tab + Enter)
    item.tabIndex = 0;
    item.addEventListener("keydown", function (event) {
        if (event.key === "Enter") {
            item.click();
        }
    });
});

// Sluiten met de knop, door naast de afbeelding te klikken of met Escape
sluitKnop.addEventListener("click", sluitLightbox);

lightbox.addEventListener("click", function (event) {
    if (event.target === lightbox) {
        sluitLightbox();
    }
});

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        sluitLightbox();
    }
});
