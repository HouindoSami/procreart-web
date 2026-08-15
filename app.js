// Je récupère le formulaire
const formulaire = document.querySelector("form");

// J'écoute l'evernement submit du formulaire
formulaire.addEventListener("submit", (evenement) => {

    // Empêcher la page de se recharger completement
    evenement.preventDefault();

    // Je récupère les valeurs saisies dans les champs du formulaire
    const identifiant = document.querySelector("#identifiant").value;
    const motdepasse = document.querySelector("#motdepasse").value;

    // Vérifier les données saisies
    if (identifiant === "") {
        alert("Veuillez entrer votre identifiant");
        return;
    }

    if (motdepasse === "") {
        alert("Veuillez entrer votre mot de passe");
        return;
    }

    // Permettre l'affichage dans la console du navigateur (log) pour déboguer
    console.log("Tentative de connexion :",identifiant);
    const message = "Connexion simulée pour " + identifiant + " (pas envoyer au serveur)"
    alert(message);

})

async function chargerDemandes() {
    try {
        const reponse = await fetch("demandes.json");
        const demandes = await reponse.json();

        console.log("Demandes chargées");
        console.table(demandes);

        const creees = demandes.filter((d) => d.statut === "Cree CYRUS");
        console.log("Demandes créées");
        console.table(creees);

        const totalHeures = demandes.reduce((total,d) => total + d.heures,0);
        console.log("Total heures :", totalHeures);
    } catch (erreur) {
        console.error("erreur de chargement :", erreur);
    }
    
}

chargerDemandes();