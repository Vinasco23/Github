//Haal het element "leeftijd" op uit het HTML document en sla dit op in de variable outputText.
let outputText = document.getElementById("leeftijd");
//vraag aan de gebruiker  d.m.v functie prompt in welke jaar ben je geboren en sla dit op in de variable geboortejaar.
let geboortejaar = prompt("in welke jaar ben je geboren?");
//maak de rekensom van het huidige jaar de - de geboortejaar van de gebruiker en sla dit op in variable leeftijd
let leeftijd = 2026 - Number(geboortejaar);
//pak het element outputText en volg text + leeftijd toe aan deze variable
outputText.innerHTML = "je bent ongerveer " + leeftijd + " jaar oud.";

console.log("outputText");
