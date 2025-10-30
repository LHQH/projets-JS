const prompt = require('prompt-sync')()
let answer = ""
let score = 0
let qOne = {
    sentence: "quelle est la capitale de la France ?",
    responses: ["A) Marseille", "B) Paris", "C) Toulon", "D) Bordeaux"],
    good: "B"
}
let qTwo = {
    sentence: "de quelle couleurs est composé le drapeau Japonais ? ",
    responses: ["A) Jaune et vert", "B) Bleu et Jaune", "C) Rouge et blanc", "D) blanc et noir"],
    good: "C"
}
let qThree = {
    sentence: "En quelle année s'est deroulée la Revolution Francaise ? ?",
    responses: ["A) 1602", "B) 1789", "C) 1968", "D) -2 avant J.C.V.D"],
    good: "B"
}
let qFour = {
    sentence: "quel est le plus grand ocean du monde ?",
    responses: ["A) océan Atlantique", "B) Ocean Indien", "C) océan Pacifique", "D) océan Artique"],
    good: "C"
}
let qFive = {
    sentence: "qui a peint la Joconde ?",
    responses: ["A) Michel-Ange", "B) Raphaël", "C) Monet", "D) Leonard De Vinci"],
    good: "D"
}
let questArray = [qOne, qTwo, qThree, qFour, qFive]
for (let i = 0; i < questArray.length; i++) {
    console.log(questArray[i].sentence);
    for (let j = 0; j < questArray[i].responses.length; j++) {
        console.log(questArray[i].responses[j]);
    }
    answer = prompt("quel est votre choix ? ")
    while (answer !== "A" && answer !== "B" && answer !== "C" && answer !== "D") {
        console.log("Veuillez choisir entre A,B,C OU D");
        answer = prompt()
    }
    if (answer == questArray[i].good) {
        console.log("BONNE REPONSE");
        score++
    } else {
        console.log("MAUVAISE REPONSE");
    }
} console.log(" QUIZZ TERMINER // " + score + " BONNE REPONSE(S)");

