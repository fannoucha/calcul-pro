console.log("C'est connecté")
const boutonsSci = document.querySelectorAll(".sci");
function arrondir(nombre) {
    return parseFloat(nombre.toFixed(10));
}
boutonsSci.forEach(function(bouton) {
    bouton.addEventListener("click", function() {
        const nom = bouton.textContent.trim();
        const x = lireAffichage();
        let resultat;

        if(nom === "x²") {
            resultat = x * x;
        }
        else if (nom === "x³") {
            resultat = x * x * x;
        }
        else if (nom === "10^x") {
            premierNombre = 10;
            operation = "^";
            expression.textContent = "1O ^";
            afficher(10);
            nouvelleSaisie = true;
            return;
        }
        else if (nom === "xⁿ" || nom === "xn") {
            premierNombre = x;
            operation = "^";
            nouvelleSaisie = true;
            return;
        }
        if (resultat === undefined) {
            return;
        }
        afficher(arrondir(resultat));
        nouvelleSaisie = true;
    });
});