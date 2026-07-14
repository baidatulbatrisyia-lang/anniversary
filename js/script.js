// ===========================
// PAGE CONTROL
// ===========================

const pages = document.querySelectorAll(".page");


function showPage(pageNumber){

    pages.forEach(page=>{
        page.classList.remove("active");
    });


    document
    .getElementById(`page${pageNumber}`)
    .classList.add("active");

}




// ===========================
// NO BUTTON RUN AWAY 😂
// ===========================


const noBtn = document.getElementById("noBtn");


noBtn.addEventListener("mouseover",moveNoButton);

noBtn.addEventListener("touchstart",moveNoButton);



function moveNoButton(){


    const x = Math.random()*300 - 150;

    const y = Math.random()*200 - 100;


    noBtn.style.transform =
    `translate(${x}px,${y}px)`;


}






// ===========================
// YES BUTTON
// ===========================


const yesBtn = document.getElementById("yesBtn");

const music = document.getElementById("music");


yesBtn.addEventListener("click",()=>{


    showPage(2);


    music.play()
    .then(()=>{

        console.log("Music playing");

    })
    .catch(error=>{

        console.log("Music blocked:", error);

    });



    startFireworks();


});






// ===========================
// NEXT BUTTONS
// ===========================


const nextButtons =
document.querySelectorAll(".nextBtn");


let currentPage = 2;



nextButtons.forEach(button=>{


button.addEventListener("click",()=>{


    currentPage++;


    showPage(currentPage);



    if(currentPage===3){

        typeLetter();

    }


});


});






// ===========================
// FLOATING HEARTS
// ===========================


const heartContainer =
document.querySelector(".hearts");



function createHeart(){


const heart =
document.createElement("div");



heart.className="heart";


heart.innerHTML="❤️";



heart.style.left =
Math.random()*100+"vw";



heart.style.animationDuration =
(5+Math.random()*5)+"s";



heart.style.fontSize =
(15+Math.random()*30)+"px";



heartContainer.appendChild(heart);



setTimeout(()=>{

heart.remove();

},10000);



}



setInterval(createHeart,300);








// ===========================
// LOVE LETTER TYPING
// ===========================


const message =

`
Dear Rezza,

Happy 1st Anniversary ❤️

After everything life put me through,

I'm grateful it led me to you.

Thank you for becoming 
the peace I never knew I needed" ❤️

`;



let letterIndex=0;



function typeLetter(){


const letter =
document.getElementById("letter");



letter.innerHTML="";



letterIndex=0;



function typing(){


if(letterIndex < message.length){


letter.innerHTML +=
message.charAt(letterIndex);


letterIndex++;


setTimeout(typing,50);


}


}


typing();


}








// ===========================
// PHOTO SLIDESHOW
// ===========================


const photos=[

"images/photo1.jpg",

"images/photo2.jpg",

"images/photo3.jpg"

];



let photoIndex=0;



setInterval(()=>{


const photo =
document.getElementById("photo");


if(photo){


photoIndex++;


if(photoIndex>=photos.length){

photoIndex=0;

}


photo.src =
photos[photoIndex];


}


},3000);








// ===========================
// MUSIC BUTTON
// ===========================





const musicBtn =
document.getElementById("musicBtn");



let playing=false;



musicBtn.addEventListener("click",()=>{


if(playing){


music.pause();

musicBtn.innerHTML="🎵";


}

else{


music.play();

musicBtn.innerHTML="⏸️";


}


playing=!playing;



});








// ===========================
// DATE INVITATION
// ===========================


const dateYes = document.getElementById("dateYes");

const dateNo = document.getElementById("dateNo");

const dateText = document.getElementById("dateText");



let noCount = 0;


let yesScale = 1;

let noScale = 1;



const noMessages = [

    "Are you sure? 🥺",

    "Really sure? 😢",

    "Think again... 🥹",

    "Last chance... 😭",

    "No more escaping 😏❤️"

];



const yesMessages = [

    "YES ❤️",

    "YES PLEASE ",

    "PLEASE SAY YES ",

    "YESSS ",

    "ONLY YES LEFT"

];




dateNo.addEventListener("click",()=>{


    if(noCount < 5){


        // Change texts

        dateNo.innerHTML =
        noMessages[noCount];


        dateYes.innerHTML =
        yesMessages[noCount];



        dateText.innerHTML =
        "Choose carefully 🤭";



        noCount++;




        // YES grows

        yesScale += 0.35;


        dateYes.style.transform =
        `scale(${yesScale})`;




        // NO shrinks

        noScale -= 0.15;


        if(noScale < 0.25){

            noScale = 0.25;

        }


        dateNo.style.transform =
        `scale(${noScale})`;





        // Final stage

        if(noCount === 5){


            dateYes.innerHTML =
            "❤️ YES !! ❤️";



            dateYes.style.position="fixed";


            dateYes.style.top="0";


            dateYes.style.left="0";


            dateYes.style.width="100vw";


            dateYes.style.height="100vh";


            dateYes.style.borderRadius="0";


            dateYes.style.fontSize="70px";


            dateYes.style.zIndex="9999";



            dateNo.style.opacity="0";


            dateText.innerHTML =
            "You knew the answer 😌❤️";


        }


    }


});







dateYes.addEventListener("click",()=>{


    showPage(6);


});







/// ===========================
// REAL GIFT OPENING
// ===========================


const openGift =
document.getElementById("openGift");


const giftBox =
document.getElementById("giftBox");


const giftText =
document.getElementById("giftText");



openGift.addEventListener("click",()=>{


// shake first

giftBox.classList.add("shake");



giftText.innerHTML =
"Opening your surprise... ✨";



openGift.style.display="none";



setTimeout(()=>{


giftBox.classList.remove("shake");

giftBox.classList.add("open");



giftText.innerHTML =
"Something special is waiting for you ❤️";



},800);





setTimeout(()=>{


confetti();


showPage(7);



},2500);



});






// ===========================
// FIREWORKS
// SIMPLE EFFECT
// ===========================


function startFireworks(){


const area =
document.getElementById("fireworks");



for(let i=0;i<40;i++){


let spark =
document.createElement("div");


spark.innerHTML="✨";


spark.style.position="absolute";


spark.style.left =
Math.random()*100+"%";


spark.style.top =
Math.random()*100+"%";


spark.style.fontSize="30px";



area.appendChild(spark);



setTimeout(()=>{

spark.remove();

},3000);



}



}









// ===========================
// CONFETTI EFFECT
// ===========================


function confetti(){


    for(let i=0; i<80; i++){


        let piece = document.createElement("div");


        piece.className="confetti";


        piece.innerHTML =
        ["❤️","✨","🎉","💛"][Math.floor(Math.random()*4)];



        piece.style.left =
        Math.random()*100 + "vw";



        piece.style.animationDuration =
        (2 + Math.random()*3) + "s";



        piece.style.fontSize =
        (15 + Math.random()*25) + "px";



        document.body.appendChild(piece);



        setTimeout(()=>{

            piece.remove();

        },5000);



    }

}