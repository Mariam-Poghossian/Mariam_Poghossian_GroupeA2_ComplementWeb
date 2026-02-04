
    function getRandomInt(min, max){
        min = Math.ceil(min);
        max = Math.floor(max);
        return Math.floor(Math.random() * (max-min) + min);
    }
    
    let A_aleatoire = [];

    for (let I_i=0; I_i <20; I_i++){
        A_aleatoire[I_i]  =getRandomInt(-10,40);
    }
    console.log(A_aleatoire);

    let changement = document.getElementById("temp"); //variable "changement" qui pointe vers la class html temp

    let I_i=0;

    let message = document.getElementById("message");

    let listeTemperatures = document.getElementById("liste-temperatures");

    function parcours(){
        if (I_i>=A_aleatoire.length){
            return;
        }
        changement.innerHTML = A_aleatoire[I_i]; //affiche la valeur actuel
        changement.setAttribute("value", A_aleatoire[I_i]);

        message.innerHTML ="";

        if (A_aleatoire[I_i] < 0) {
        let phrase = document.createElement("p");
        phrase.textContent = "Brrrrrrr, un peu froid ce matin, mets ta cagoule !";
        message.appendChild(phrase);
        }

        if (A_aleatoire[I_i] > 30) {
        let phrase = document.createElement("p");
        phrase.textContent = "Caliente ! Vamos a la playa, ho hoho hoho !!";
        message.appendChild(phrase);
        }

        //effacer les classes
        changement.classList.remove("couleur-bleue", "couleur-vert", "couleur-orange", "couleur-rouge");
        
        if (A_aleatoire[I_i]>=-10 && A_aleatoire[I_i]<0){
            changement.classList.add("couleur-bleue");
            
        }
        else if(A_aleatoire[I_i]>=0 && A_aleatoire[I_i]<20){
            changement.classList.add("couleur-vert");
        }
        else if(A_aleatoire[I_i]>=20 && A_aleatoire[I_i]<30){
            changement.classList.add("couleur-orange");
        }
        else if(A_aleatoire[I_i]>=30 && A_aleatoire[I_i]<=40){
            changement.classList.add("couleur-rouge");
        }

        


        let classe = "";
        if (A_aleatoire[I_i]>=-10 && A_aleatoire[I_i]<0){
            classe = "couleur-bleue";
        }
        else if(A_aleatoire[I_i]>=0 && A_aleatoire[I_i]<20){
            classe = "couleur-vert";
        }
        else if(A_aleatoire[I_i]>=20 && A_aleatoire[I_i]<30){
            classe = "couleur-orange";
        }
        else if(A_aleatoire[I_i]>=30 && A_aleatoire[I_i]<=40){
            classe = "couleur-rouge";
        }

        listeTemperatures.innerHTML += '<div class="' + classe + '">' + A_aleatoire[I_i] + ' °C</div>';




    I_i++;
}

    function temper(){
     
    }

    function hist(){

    }


    parcours();
    setInterval(parcours,2000);