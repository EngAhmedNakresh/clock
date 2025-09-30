let houres = document.getElementById("houres")
let mintue = document.getElementById("mintue")
let sec = document.getElementById("sec")

let houreCounter = 1
let minteCounter = 0
let secCounter = 0

// houre function & display 
setInterval(function(){
    houreCounter++;
    
    if(houreCounter > 12){
        houreCounter = 1;
    }

    houres.textContent/*=value in input*/ = houreCounter; /*display*/
},3600000)

// mintue function & display 
setInterval(function(){
    minteCounter++;

    if(minteCounter === 60){
        minteCounter = 0;
    }

    mintue.textContent = minteCounter;
},60000)

// sec function & display
setInterval(function(){
    secCounter++;

    if(secCounter === 60){

        secCounter = 0;
    }

    sec.textContent = secCounter;
},1000)



function ChangeTheme(){   /*function change theme when click on btn*/

    let R = Math.floor(Math.random() *255);
    let G = Math.floor(Math.random() *255);
    let B = Math.floor(Math.random() *255);

    document.body.style.backgroundColor = `rgb(${R} , ${G} , ${B})`
}


document.addEventListener("keydown" , function(press){   /*function change theme when click on Space*/
    if(press.code === "Space"){

        let R = Math.floor(Math.random() *255);
        let G = Math.floor(Math.random() *255);
        let B = Math.floor(Math.random() *255);

        document.body.style.backgroundColor = `rgb(${R} , ${G} , ${B})`
    }

    console.log(press);   
});
