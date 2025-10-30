const prompt = require('prompt-sync')()

let choice = 0
let yourChoiceOne = 0
let yourChoiceTwo = 0
let yourChoiceThree = 0
console.log(`Le réveil sonne, tu ouvre les yeux difficilement. la nuit a été courte.
    le temps passé sur Rocket league pour passer au rang de challenger ta tenue éveillé bien plus que ce 
    que tu supporte habituellement.
    apres avoir ton destin en main,et, etre passer par la salle de bain, tu decide d'entamer ta journée un café a la main.
    tu arrive dans les escaliers qui descendent a ta porte donnant sur la rue.
    la tout à coup, tu sent une odeur familière.
    un plat de tartiflette est devant la derniere marche.
    tu sens que quelque chose cloche.
    deux choix s'illuminent dans ta tête :
    descendre les escalier pour choper le plat encore fumant ou bien observer un peu mieux l'environnement.
    que decide tu ? `);

choice = prompt("descendre ou observer ?: ")
while (choice !== "descendre" && choice !== "observer") {
    console.log(`tu ne parviens pas te decider, tu es encore mal réveiller.
        il va falloir tout de même faire un choix`);

    choice = prompt()
}
yourChoiceOne = (`tu as choisi ${choice}`)
console.log(yourChoiceOne);

if (choice == "descendre") {
    console.log(`tu commence a mettre un pied sur la premiere marche, puis naturelleùent la deuxieme.
        le fumet de la tartiflette te titille les narine. mais a peine tu commence a t'imaginer te regaler, 
        tu glisse sur une marche et commence a devaler les escalier la tête la premiere.
        tu te reveille à l'hopital, un bras dans le plâtre. pour toi l'aventure s'arrête ici. `);
} else if (choice == "observer") {
    console.log(`Tu remarque une chose bizzare. il n'y à aucune raison logique au fait qu'un plat de tartiflette
        t'attende tranquillement dans ton entrée d'appartement.
        tu te frotte les yeux et ahuri, remarque qu'il n'y a rien en bas.
        de plus, tu vois sur la 5eme marche une tache brillante. de plus prés tu t'apercois que c'est un peu d'eau.
        tu descend prudemment les escalier et atteint enfin la porte de l'entrée.
        tu t'apprête a sortir quand tu te met encore a sentir le doux fumet de ton plat favori.
        tu tourne la tête et tu vois de nouveau le plat dans ton salon.
        la même question se pose....
        aller dans le salon a la poursuite de cette sainte tartiflette? ou bien partir travailler comme il serait
        evident de faire ?
          que choisi-tu ? `);
    choice = prompt("tartiflette ou travail ?: ")
    while (choice !== "tartiflette" && choice !== "travail") {
        console.log(`ton cerveau bug, mais tu vas y arriver, que choisis-tu ? 
        tartiflette ou travail ? `);

        choice = prompt()
    }
    yourChoiceTwo = (`tu as choisi ${choice}`)
    console.log(yourChoiceTwo);

    if (choice == "travail") {
        console.log(`tu choisis d'assumer tes responsabilité. tu ouvre ta porte d'entrée , la referme derriere toi avant de la 
            verouillée. tu pars d'un bon élan avant d'entendre un bruit sourd au dessus de toi.
            tu léve les yeux et apercois un avion arriver dans ta direction.
            tu as peine le temps de réaliser ce qui se passe que l'avion se crash sur toi.
            l'aventure s'arrête ici pour toi.`);

    } else if (choice == "tartiflette") {
        console.log(`tu entre dans le salon. le plat tant désirer est poser sur la table. les rayons du soleil se faufile
            au travers des rideaux de ta fenêtre. Tu fais un pas, puis deux.... puis apres un clignement des yeux,
            le plat disparaît de nouveau.
            tu n'en reviens pas.
            tu te decide donc, decu, de prendre la porte pour aller travailler quand tu entend un bruit venant de l'etage.
            de nouveau ton cerveau se met a reflechir.
            que faire ? remonter dans la chambre ? ou bien prendre la porte d'entrée pour aller travailler ? `);
        choice = prompt("monter ou partir?: ")
        while (choice !== "monter" && choice !== "partir") {
            console.log(`ton cerveau bug, mais tu vas y arriver, que choisis-tu ? 
        monter ou partir ? `);

            choice = prompt()
        }
        yourChoiceThree = (`tu as choisi ${choice}`)
        console.log(yourChoiceThree);
        if (choice == "partir") {
            console.log(`tu choisis d'assumer tes responsabilité. tu ouvre ta porte d'entrée , la referme derriere toi avant de la 
            verouillée. tu pars d'un bon élan avant d'entendre un bruit sourd au dessus de toi.
            tu léve les yeux et apercois un avion arriver dans ta direction.
            tu as peine le temps de réaliser ce qui se passe que l'avion se crash sur toi.
            l'aventure s'arrête ici pour toi.`);

        } else if (choice == "monter") {
            console.log(`Cette fois, tu decide d'y aller d'un pas rapide.
                tu reviens dans les escaliers et les monte deux par deux en evitant la flaque d'eau.
                tu arrive dans la chammbre et horreur, une phrase est écrit sur tout les murs, dans tout les 
                sens. tu prend une seconde a dechiffrer le message.
                "TARTIFLETTE is a LIE"
                puis tu tu entend de loin une petite mélodie...
                tu te reveille en sueur dans ton lit.
                tout ca n'etais qu'un affreux cauchemard.
                tu entend une douce voix te dire : "chérie ! la tartiflette est prête"
                mais apres ce que tu viens de vivre, est-ce vraiment le cas ? 
                FIN`);
            console.log(`Bravo tu as fini cette petite aventure, Voici tes decisions :
                     ${yourChoiceOne} puis ${yourChoiceTwo} et enfin ${yourChoiceThree}`);


        }
    }

}




