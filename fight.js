const prompt = require('prompt-sync')()
let atkOne = {
    name: "1) frappe rapide",
    power: 10,
    accurancy: 50
}
let atkTwo = {
    name: "2) soin",
    power: 15,
    accurancy: 33
}
let atkThree = {
    name: "3) coup puissant",
    power: 20,
    accurancy: 33
}
let atkFour = {
    name: "4) frappe devastatrice",
    power: 30,
    accurancy: 25
}
let user = {
    name: "combattant",
    health: 50,
    move: [atkOne, atkTwo, atkThree, atkFour]
}
let computer = {
    name: "sombre lutin",
    health: 50,
    move: [atkOne, atkTwo, atkThree, atkFour]
}
function randomize(min, max) {

    return Math.round(Math.random() * (max - min) + min)
}
function cpuChoiceAtk(min, max) {

    return Math.round(Math.random() * (max - min) + min)

}
function choiceAtk() {
    let choice = 0
    console.log("LISTE D'ATTAQUE : ");

    for (let i = 0; i < user.move.length; i++) {
        console.log(user.move[i].name);

    }
    choice = parseFloat(prompt("Quelle attaque lancer ? : "))
    while (choice != 1 && choice != 2 && choice != 3 && choice != 4) {
        console.log("Veuillez choisir 1, 2, 3 ou 4");
        choice = parseFloat(prompt())

    } return choice - 1

}
function atkSuccess(attacker, choice) {
    if (user.name == attacker) {
        if (user.move[choice].accurancy <= randomize(1, 100)) {
            if (choice == 1) {
                console.log(user.name + " Lance SOIN ");
                console.log("ATTAQUE REUSSI !");
                user.health = user.health + 15
                console.log("points de vie de " + user.name + " = " + user.health);
                console.log("points de vie de " + computer.name + " = " + computer.health);
            } else {
                console.log(user.name + " lance " + user.move[choice].name);
                console.log("ATTAQUE REUSSI !");
                computer.health = computer.health - user.move[choice].power
                console.log("points de vie de " + user.name + " = " + user.health)
                console.log("Points de vie restant du " + computer.name + " = " + computer.health)

            }

        } else if (choice == 1) {
            console.log(user.name + " Lance SOIN ");
            console.log("ATTAQUE RATE !");
        }

        else {
            console.log(user.name + " lance " + user.move[choice].name)
            console.log("ATTAQUE RATE !")
            console.log("points de vie de " + user.name + " = " + user.health)
            console.log("points de vie de " + computer.name + " = " + computer.health);
        }
    } else {
        if (computer.move[choice].accurancy <= randomize(1, 100)) {
            if (cpuChoiceAtk(0, 3) == 1) {
                console.log(computer.name + " Lance SOIN ");
                console.log("ATTAQUE REUSSI !");
                computer.health = computer.health + 15
                console.log("points de vie de " + user.name + " = " + user.health)
                console.log("Points de vie restant du " + computer.name + " = " + computer.health)
            } else {
                console.log(computer.name + " lance " + computer.move[choice].name)
                console.log("ATTAQUE REUSSI !");
                user.health = user.health - computer.move[choice].power
                console.log("Points de vie restant du " + user.name + " = " + user.health)
                console.log("points de vie de " + computer.name + " = " + computer.health);
            }
        } else {
            console.log(computer.name + " lance " + computer.move[choice].name)
            console.log("ATTAQUE RATE !")
            console.log("points de vie de " + user.name + " = " + user.health)
            console.log("points de vie de " + computer.name + " = " + computer.health);
        }
    }
}
let turn = 0
while (user.health > 0 && computer.health > 0) {
    atkSuccess(user.name, choiceAtk())
    if (computer.health <= 0) {
        console.log("GAGNE !");
        break
    }
    atkSuccess(computer.name, cpuChoiceAtk(0, 3))
    if (user.health <= 0) {
        console.log("PERDU !");
        break
    }
    console.log("FIN DU TOUR : " + turn)
    turn++





}
