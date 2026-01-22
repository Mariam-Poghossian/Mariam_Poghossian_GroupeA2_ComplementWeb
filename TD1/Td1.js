
    function getRandomInt(min, max){
        min = Math.ceil(min);
        max = Math.floor(max);
        return Math.floor(Math.random() * (max-min) + min);
    }
    
    var A_aleatoire = [];

    for (let I_i=0; I_i <20; I_i++){
        A_aleatoire[I_i]  =getRandomInt(-10,40);
    }
    console.log(A_aleatoire);


    var changement = document.getElementById("bjr");
    changement.innerHTML = A_aleatoire[0];
    var I_i=0;

    for (let I_i=0; I_i<A_aleatoire.length; I_i++){
        const S_content = changement.innerHTML;
        changement.innerHTML = A_aleatoire[I_i];   
        
    }
    

    function parcours(){
        if (I_i>A_aleatoire.length){
            return;
        }
        changement.innerHTML = A_aleatoire[I_i];
        I_i++;
    }

    parcours();
    setInterval(parcours,2000);