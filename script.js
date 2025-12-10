// Afficher la date actuelle automatiquement
const dateElement = document.getElementById('date-display');
const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
const today = new Date();

// Vérification si l'élément existe pour éviter les erreurs
if(dateElement) {
    dateElement.innerHTML = today.toLocaleDateString("en-US", options);
}

// Fonction pour simuler le bouton Fact-Check
function launchFactCheck() {
    alert('Launching Fact-Checking Database...\nAccess Granted.');
}