const params = new URLSearchParams(window.location.search);
const id = params.get("discordId");

document.getElementById("discordId").textContent = id;

// FAUSSE DB (à remplacer par API FiveM / MySQL)
const users = {
"1": {name:"Louis", grade:"Mécanicien", status:"Actif"},
"2": {name:"Paul", grade:"Chef", status:"Repos"}
};

if(users[id]){
document.getElementById("name").textContent = users[id].name;
document.getElementById("grade").textContent = users[id].grade;
document.getElementById("status").textContent = users[id].status;
}