console.log("C'est connecté!")
const affichage = document.querySelector("#display");
const boutonsChiffres = document.querySelectorAll(".chiffre");
const boutonsSignes = document.querySelectorAll(".sign");
const boutonEgal = document.querySelector(".egal");
const boutonReset = document.querySelector(".reset");
const boutonInverse = document.querySelector(".signs");
const boutonPourcent = document.querySelector(".percent");
const expression = document.querySelector("#expression");
//--------------------------------------------------------------
let premierNombre = null;
let operation = "";
let nouvelleSaisie = false;
function lireAffichage() {
    return Number(affichage.value.replace(",","."));
}
function afficher(nombre) {
    affichage.value = String(nombre).replace(".",",");
}

boutonsChiffres.forEach(function(bouton){
    bouton.addEventListener("click", function () {
        const caractere = bouton.textContent;
        if (nouvelleSaisie === true) {
            affichage.value = "";
            nouvelleSaisie = false;
            if (operation === "") {
        expression.textContent = "";
            }
        }
        if (caractere === "," && affichage.value.includes(",")) {
            return;
        }
        affichage.value += caractere
    });
});
boutonsSignes.forEach(function(bouton){
    bouton.addEventListener("click", function() {
        premierNombre = lireAffichage();
        operation = bouton.textContent;
        expression.textContent = String(premierNombre).replace(".", ",") + " " + operation;
        nouvelleSaisie = true;
    });
});
boutonReset.addEventListener("click", function(){
    affichage.value = "";
    expression.textContent = "";
    premierNombre = null;
    operation = "";
    nouvelleSaisie = false;
});
boutonInverse.addEventListener("click", function() {
    if(affichage.value ==="") {
        return;
    }
    afficher(lireAffichage() * -1);
});
boutonPourcent.addEventListener("click", function() {
    if(affichage.value ==="") {
        return;
    }
    afficher(lireAffichage() / 100);
});
boutonEgal.addEventListener("click", function() {
    if (operation === "") {
        return;
    }
    const deuxiemeNombre = lireAffichage();
    let resultat;
    
    if (operation === "+") {
        resultat = premierNombre + deuxiemeNombre;
    }
    else if (operation === "x") {
        resultat = premierNombre * deuxiemeNombre;
    }
    else if (operation === "-") {
        resultat = premierNombre - deuxiemeNombre;
    }
    else if (operation === "÷") {
        if(deuxiemeNombre === 0) {
            affichage.value = "Erreur";
            premierNombre = null;
            operation = "";
            nouvelleSaisie = true;
            return;
        }
        resultat = premierNombre / deuxiemeNombre;
    }                      
    else if (operation === "^") {
        resultat = premierNombre ** deuxiemeNombre;
    }
    expression.textContent = String(premierNombre).replace(".", ",") + " " + operation + " " + affichage.value + " =";
    afficher(parseFloat(resultat.toFixed(10)));
    premierNombre = null;
    operation = "";
    nouvelleSaisie = true;
});

