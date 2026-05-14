// EXERCICE 1

const etudiant = { nom: 'Ali', note: 18 };
// Lire le tableau existant
const etudiants = JSON.parse(localStorage.getItem('etudiants')) || [];
// Ajouter l'étudiant
etudiants.push(etudiant);
// Sauvegarder
localStorage.setItem('etudiants', JSON.stringify(etudiants));

// EXERCICE 2

function ajouterElement(texte) {
    const list = document.getElementById('ma-liste');
    const li = document.createElement('li');
    li.textContent = texte;
    list.appendChild(li);
}

// exercice 3
function trouverExamen(nomExamen, proprietaire) {
 const key = 'examens_' + proprietaire;
 /* À COMPLÉTER */
    const exams = JSON.parse(localStorage.getItem(key)) || [];
    const exam = exams.find(e => e.nom === nomExamen);
    return exam || null;
}

// CORIGER

// clic -> click
document.getElementById('btn').addEventListener('click', function() {
    // getElement -> getElementById
    const nom = document.getElementById('nom').value;
    // {} -> []
 const exams = JSON.parse(localStorage.getItem('examens')) || [];
 exams.push({ nom: nom });
 localStorage.setItem('examens', JSON.stringify(exams));
})