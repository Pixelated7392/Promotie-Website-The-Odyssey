/* =====================================================
   FAQ: vraagformulier controleren en versturen
   ===================================================== */

const formulier = document.getElementById("vraag-formulier");
const formulierFout = document.getElementById("formulier-fout");
const bedankt = document.getElementById("formulier-bedankt");

/*
 * Unhappy scenario: het vraagformulier kan niet worden geladen.
 * De velden worden dan verborgen en er verschijnt een foutmelding.
 * Te testen met faq.html?test=fout
 */
function formulierNietBeschikbaar() {
    formulier.hidden = true;
    formulierFout.hidden = false;
}

/*
 * Zet een foutmelding onder een veld (of haalt hem weg als melding leeg is).
 */
function zetFout(veld, melding) {
    const foutTekst = veld.parentElement.querySelector(".veld-fout");
    foutTekst.textContent = melding;
    veld.classList.toggle("ongeldig", melding !== "");
}

/*
 * Controleert één veld en geeft true terug als het goed is ingevuld.
 */
function controleerVeld(veld) {
    const waarde = veld.value.trim();

    if (waarde === "") {
        zetFout(veld, "Dit veld is verplicht.");
        return false;
    }

    // Een e-mailadres moet een @ en een punt erna hebben
    if (veld.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(waarde)) {
        zetFout(veld, "Vul een geldig e-mailadres in.");
        return false;
    }

    if (veld.id === "vraag-tekst" && waarde.length < 10) {
        zetFout(veld, "Je vraag moet minimaal 10 tekens lang zijn.");
        return false;
    }

    zetFout(veld, "");
    return true;
}

/*
 * Bij het versturen: alle verplichte velden controleren.
 * Is alles goed, dan tonen we een bedankmelding.
 * (Er is geen server, dus de vraag wordt niet echt verstuurd.)
 */
function verstuurFormulier(event) {
    event.preventDefault(); // pagina niet herladen

    const velden = formulier.querySelectorAll("[required]");
    let allesGoed = true;

    velden.forEach(function (veld) {
        if (!controleerVeld(veld)) {
            allesGoed = false;
        }
    });

    if (allesGoed) {
        formulier.reset();
        formulier.hidden = true;
        bedankt.hidden = false;
    } else {
        // Ga naar het eerste foute veld
        formulier.querySelector(".ongeldig").focus();
    }
}

// Starten
if (haalTestModus() === "fout") {
    formulierNietBeschikbaar();
} else {
    formulier.addEventListener("submit", verstuurFormulier);

    // Een veld opnieuw controleren zodra je het verlaat
    formulier.querySelectorAll("[required]").forEach(function (veld) {
        veld.addEventListener("blur", function () {
            controleerVeld(veld);
        });
    });
}
