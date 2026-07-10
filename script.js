/* ================================================= */
/* STARLIGHT OS */
/* JAVASCRIPT PART 1/4 */
/* ================================================= */


/* ================================================= */
/* SCENE CONTROL */
/* ================================================= */


const scenes = document.querySelectorAll(".scene");


function openScene(sceneID){

    scenes.forEach(scene=>{

        scene.classList.remove("active");

    });


    const target = document.getElementById(sceneID);


    if(target){

        target.classList.add("active");

    }

}





/* ================================================= */
/* MUSIC SYSTEM BASIC SETUP */
/* ================================================= */


const music = document.getElementById("bgMusic");


const songs = [

    "music/udiudi.mp3",
    "music/attention.mp3"

];


let currentSong = 0;



function changeSong(number){


    if(!music) return;


    currentSong = number;


    music.src = songs[currentSong];


    music.volume = 0.5;


    music.play();


}







/* ================================================= */
/* BOOT SYSTEM */
/* ================================================= */


let progress = 0;


const progressBar =
document.getElementById("progressBar");


const bootText =
document.getElementById("bootText");



const bootMessages = [

    "Initializing Starlight OS...",
    "Loading Memories...",
    "Preparing Surprise Module...",
    "Unlocking Special Access...",
    "System Ready ❤️"

];



let bootLoader = setInterval(()=>{


    progress++;



    if(progressBar){

        progressBar.style.width =
        progress + "%";

    }




    if(progress % 20 === 0){


        bootText.innerHTML =
        bootMessages[(progress/20)-1];


    }





    if(progress >= 100){



        clearInterval(bootLoader);



        setTimeout(()=>{


            openScene("scannerScreen");


            startScanner();


        },1500);



    }




},50);







/* ================================================= */
/* SCANNER SYSTEM */
/* ================================================= */



function startScanner(){



const scanLine =
document.getElementById("scanLine");


const scannerStatus =
document.getElementById("scannerStatus");



let scanPosition = -10;



let scannerMove = setInterval(()=>{


    scanPosition += 3;



    if(scanLine){


        scanLine.style.top =
        scanPosition+"px";


    }




    if(scanPosition > 380){


        scanPosition=-10;


    }




},20);





const scanMessages=[


    "Scanning Face...",
    "Analyzing Memories...",
    "Checking Emotional Data...",
    "Access Granted ❤️"


];




let index=0;



let messageTimer=setInterval(()=>{



    if(scannerStatus){


        scannerStatus.innerHTML =
        scanMessages[index];


    }



    index++;




    if(index >= scanMessages.length){



        clearInterval(messageTimer);


        clearInterval(scannerMove);



        setTimeout(()=>{


            openScene("resultScreen");


            showResults();



        },2000);



    }




},1200);



}









/* ================================================= */
/* RESULT TYPING */
/* ================================================= */


function showResults(){



const resultLines =
document.getElementById("resultLines");



if(!resultLines) return;




resultLines.innerHTML="";



const results=[


"Name : Beautiful Soul ❤️",

"Personality : Extremely Special",

"Memory Storage : Unlimited",

"Smile Detection : 100%",

"Access Level : Only For You"


];



let line=0;



function typeResult(){



    if(line < results.length){



        resultLines.innerHTML +=
        results[line]+"<br>";



        line++;



        setTimeout(typeResult,800);



    }

    else{



        setTimeout(()=>{


            openScene("welcomeScreen");


        },2000);



    }



}



typeResult();



}
/* ================================================= */
/* STARLIGHT OS */
/* JAVASCRIPT PART 2/4 */
/* ================================================= */


/* ================================================= */
/* FIRST CLICK MUSIC UNLOCK */
/* ================================================= */


let musicStarted = false;


document.addEventListener("click",()=>{


    if(!musicStarted && music){


        music.src = songs[0];


        music.volume = 0.5;


        music.play();


        musicStarted = true;


    }



});








/* ================================================= */
/* WELCOME BUTTON */
/* ================================================= */


const beginButton =
document.getElementById("beginJourney");



if(beginButton){



beginButton.addEventListener("click",()=>{


    openScene("journeyScreen");



    setTimeout(()=>{


        openScene("giftScreen");



    },4000);



});



}








/* ================================================= */
/* GIFT SYSTEM */
/* ================================================= */


const gift =
document.getElementById("giftBox");



if(gift){



gift.addEventListener("click",()=>{



    gift.style.transform =
    "scale(0) rotate(360deg)";



    setTimeout(()=>{



        openScene("envelopeScreen");



    },1000);



});



}









/* ================================================= */
/* ENVELOPE SYSTEM */
/* ================================================= */



const envelope =
document.getElementById("envelope");



if(envelope){



envelope.addEventListener("click",()=>{



    envelope.style.transform =
    "scale(0) rotate(-360deg)";



    setTimeout(()=>{



        openScene("letterScreen");


        startLetter();



    },1000);



});



}









/* ================================================= */
/* LETTER TYPING SYSTEM */
/* ================================================= */



function startLetter(){



const letter =
document.getElementById("letterContent");



if(!letter) return;



letter.innerHTML="";



const message = `

Dear Beautiful Soul ❤️,


Some moments are not just moments...

they become memories forever.


This little Starlight OS

was created with lots of care,

thoughts and smiles.


Every click you make here

opens another little memory.


Thank you for being someone special.


May your life always be filled with

happiness, dreams and beautiful moments.


Keep smiling ❤️



With lots of love,

Your Special Person


`;





let position=0;



function writeLetter(){



    if(position < message.length){



        letter.innerHTML +=
        message.charAt(position);



        position++;



        setTimeout(writeLetter,45);



    }



}



writeLetter();



}









/* ================================================= */
/* LETTER TO GALLERY TRANSITION */
/* ================================================= */


let letterClicked = false;



document.addEventListener("click",()=>{



const active =
document.querySelector(".scene.active");



if(!active) return;



if(active.id==="letterScreen" && !letterClicked){



    letterClicked=true;



    setTimeout(()=>{


        openScene("galleryScreen");


    },500);



}



});
/* ================================================= */
/* STARLIGHT OS */
/* JAVASCRIPT PART 3/4 */
/* ================================================= */


/* ================================================= */
/* GALLERY SYSTEM */
/* ================================================= */



const galleryImage =
document.getElementById("galleryImage");


const galleryCaption =
document.getElementById("galleryCaption");



const photos = [

    "images/photo1.jpg",

    "images/photo2.jpg",

    "images/photo3.jpg",

    "images/photo4.jpg",

    "images/photo5.jpg"

];





const captions = [


    "my owner in her mirror ❤️",


    "baby owner with baby varun 🧸",


    "my highness 👑",


    "my owner's aunty glasses 🤓",


    "my chubby cute owner ❤️✨"


];





let photoNumber = 0;


let galleryStarted = false;








function startGallery(){



    if(!galleryImage) return;



    if(galleryStarted) return;



    galleryStarted=true;



    // change music to Attention

    changeSong(1);





    galleryImage.src =
    photos[0];



    galleryCaption.innerHTML =
    captions[0];





    let galleryTimer = setInterval(()=>{



        photoNumber++;




        if(photoNumber >= photos.length){


            photoNumber=0;


        }





        galleryImage.style.opacity=0;




        setTimeout(()=>{



            galleryImage.src =
            photos[photoNumber];



            galleryCaption.innerHTML =
            captions[photoNumber];



            galleryImage.style.opacity=1;



        },500);




    },4000);




}









/* ================================================= */
/* LETTER TO GALLERY + AUTO START */
/* ================================================= */



let galleryOpened=false;



document.addEventListener("click",()=>{



const active =
document.querySelector(".scene.active");



if(!active) return;



if(active.id==="galleryScreen" && !galleryOpened){



    galleryOpened=true;



    startGallery();




    setTimeout(()=>{


        openScene("cakeScreen");



    },22000);



}



});








/* ================================================= */
/* CAKE SYSTEM */
/* ================================================= */



const cake =
document.getElementById("cake");



if(cake){



cake.addEventListener("click",()=>{



    // return to Udi Udi

    changeSong(0);



    openScene("fireworkScreen");



    startFireworks();



});



}

/* ================================================= */
/* STARLIGHT OS */
/* JAVASCRIPT PART 4/4 */
/* FINAL VERSION */
/* ================================================= */



/* ================================================= */
/* FIREWORK CANVAS */
/* ================================================= */



function startFireworks(){



const canvas =
document.getElementById("fireworksCanvas");



if(!canvas) return;



const ctx =
canvas.getContext("2d");



canvas.width =
window.innerWidth;


canvas.height =
window.innerHeight;



let particles=[];





function createFirework(){



let x =
Math.random()*canvas.width;



let y =
Math.random()*(canvas.height/2);




for(let i=0;i<50;i++){



particles.push({



x:x,

y:y,

dx:(Math.random()-0.5)*8,

dy:(Math.random()-0.5)*8,

life:100



});



}



}







function animate(){



ctx.clearRect(

0,

0,

canvas.width,

canvas.height

);




particles.forEach((p,index)=>{



ctx.beginPath();



ctx.arc(

p.x,

p.y,

3,

0,

Math.PI*2

);



ctx.fillStyle="white";

ctx.fill();




p.x += p.dx;


p.y += p.dy;


p.life--;





if(p.life<=0){



particles.splice(index,1);



}



});



requestAnimationFrame(animate);



}





createFirework();



let fireworkInterval =
setInterval(createFirework,800);



animate();





setTimeout(()=>{



clearInterval(fireworkInterval);



openScene("endingScreen");



startEnding();



},8000);




}









/* ================================================= */
/* FINAL CINEMATIC ENDING */
/* ================================================= */



function startEnding(){



const endingText =
document.getElementById("endingText");



if(!endingText) return;



endingText.innerHTML="";



let finalMessage = `


Every smile...

Every little memory...

Every small moment...

became a beautiful chapter.


This journey was created

with one simple wish...


To make someone special

feel loved and remembered ❤️


Starlight OS is now closing...


But some memories

will always stay forever.


Happy Birthday ❤️🎂✨


Shubha Rathri 🌙✨


Sleep well...

and keep smiling ❤️



`;




let position=0;



function typeEnding(){



if(position < finalMessage.length){



endingText.innerHTML +=
finalMessage.charAt(position);



position++;



setTimeout(typeEnding,60);



}



else{



setTimeout(()=>{



document.body.style.transition=
"opacity 3s";


document.body.style.opacity=0;



},5000);



}



}



typeEnding();



}









/* ================================================= */
/* BACKGROUND STARS */
/* ================================================= */



function createStars(){



const area =
document.getElementById("particles");



if(!area) return;




for(let i=0;i<70;i++){



let star =
document.createElement("div");



star.className="star";



star.style.left =
Math.random()*100+"%";



star.style.animationDuration =
(3+Math.random()*5)+"s";



star.style.animationDelay =
Math.random()*5+"s";



area.appendChild(star);



}



}



createStars();








/* ================================================= */
/* CLICK SOUND */
/* ================================================= */



const clickSound =
document.getElementById("clickSound");



document.addEventListener("click",()=>{



if(clickSound){



clickSound.currentTime=0;


clickSound.play();



}



});





console.log(
"⭐ STARLIGHT OS FULLY LOADED ❤️"
);