/* =====================================================
   PROJECT HEARTLOCK

   MAIN GAME CONTROLLER

===================================================== */



// ==========================================
// DEVELOPMENT SETTINGS
// ==========================================


// TRUE = reset every time page opens
// FALSE = remember progress using localStorage

const DEV_MODE_RESET = true;





// ==========================================
// GAME STATE
// ==========================================


let progress = {

    cipher:false,

    memory:false,

    quiz:false

};






// ==========================================
// ELEMENT REFERENCES
// ==========================================


const loadingScreen =
document.getElementById("loadingScreen");


const game =
document.getElementById("game");


const loadingProgress =
document.getElementById("loadingProgress");


const loadingText =
document.getElementById("loadingText");



const puzzleScreens =
document.querySelectorAll(".puzzleScreen");


const openButtons =
document.querySelectorAll(".openPuzzle");


const closeButtons =
document.querySelectorAll(".closePuzzle");



const cipherStatus =
document.getElementById("cipherStatus");


const memoryStatus =
document.getElementById("memoryStatus");


const quizStatus =
document.getElementById("quizStatus");


const finalVault =
document.getElementById("finalVault");






// ==========================================
// STARTUP
// ==========================================


window.onload = ()=>{


    resetSession();


    runLoading();


};







// ==========================================
// RESET / LOAD SYSTEM
// ==========================================


function resetSession(){


    if(DEV_MODE_RESET){


        progress = {


            cipher:false,

            memory:false,

            quiz:false


        };


        localStorage.removeItem(
            "heartlockProgress"
        );


    }

    else{


        loadProgress();


    }


    updateStatus();


}








// ==========================================
// LOADING ANIMATION
// ==========================================


function runLoading(){


let amount = 0;



let messages = [

"SYSTEM CHECK...",

"VERIFYING ARCHIVE...",

"CALIBRATING VAULT...",

"INITIALIZING SECURITY...",

"READY"

];



let interval = setInterval(()=>{


amount++;


loadingProgress.style.width =
amount + "%";



if(amount % 20 === 0){


loadingText.innerHTML =
messages[(amount/20)-1];


}




if(amount >= 100){


clearInterval(interval);



setTimeout(()=>{


loadingScreen.classList.add(
"hidden"
);



game.classList.remove(
"hidden"
);



},700);



}



},40);



}









// ==========================================
// SAVE / LOAD
// ==========================================


function saveProgress(){


if(DEV_MODE_RESET){

return;

}



localStorage.setItem(

"heartlockProgress",

JSON.stringify(progress)

);


}







function loadProgress(){



let saved =

localStorage.getItem(
"heartlockProgress"
);



if(saved){


progress =
JSON.parse(saved);


}



}








// ==========================================
// PUZZLE NAVIGATION
// ==========================================



openButtons.forEach(button=>{


button.addEventListener(

"click",

()=>{


openPuzzle(
button.dataset.open
);


}

);



});






function openPuzzle(id){


document
.getElementById(id)
.classList
.remove("hidden");


}






closeButtons.forEach(button=>{


button.addEventListener(

"click",

()=>{


closePuzzle();


}

);



});






function closePuzzle(){


puzzleScreens.forEach(screen=>{


screen.classList.add(
"hidden"
);


});


}








// ==========================================
// COMPLETE PUZZLE
// ==========================================


function completePuzzle(type){


progress[type] = true;


saveProgress();


updateStatus();


}








// ==========================================
// UPDATE STATUS DISPLAY
// ==========================================


function updateStatus(){



cipherStatus.innerHTML =

progress.cipher

?

"UNLOCKED"

:

"LOCKED";




memoryStatus.innerHTML =

progress.memory

?

"UNLOCKED"

:

"LOCKED";




quizStatus.innerHTML =

progress.quiz

?

"UNLOCKED"

:

"LOCKED";



}







// ==========================================
// DEVELOPMENT COMMANDS
// ==========================================


// Still useful while building


window.completeAll = function(){


completePuzzle("cipher");

completePuzzle("memory");

completePuzzle("quiz");


};



window.resetHeartLock = function(){


localStorage.removeItem(
"heartlockProgress"
);


location.reload();


};