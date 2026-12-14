let competences=document.getElementsByClassName("competences");
let boutonC=document.getElementById("suivantc");

let i=0;
function competenceSuivante() {
    competences[i].style.display="none";
    i++;
    if (i>=competences.length) {
        i=0;
    }
    competences[i].style.display="block";
}

boutonC.addEventListener("click", competenceSuivante);

let projets=document.getElementsByClassName("projets");
let boutonP=document.getElementById("suivantp");

let p=0;
function projetSuivant() {
    projets[p].style.display="none";
    p++;
    if (p>=projets.length) {
        p=0;
    }
    projets[p].style.display="block";
}

boutonP.addEventListener("click", projetSuivant);
