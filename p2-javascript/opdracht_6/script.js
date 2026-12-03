function kluer_aanpassen(){
// haal het element titel op uit het html document en sla het op in de variable "titel"
let titel = document.getElementById("titel");
//pas de titel aan naar de kleur rood door style.color te gebruiken 
titel.style.color = "red"
//pas de titel aan naar andere tekst 
titel.innerHTML = "inhoud aangepast!"

}

kluer_aanpassen();
