/* =====================================================
   PROJECT HEARTLOCK

   VAULT SECURITY SYSTEM

===================================================== */



// ==========================================
// ELEMENTS
// ==========================================


const vault =
document.getElementById("vault");


const terminals =
document.querySelectorAll(".terminal");



const bolts =
document.querySelectorAll(".bolt");



const finalVaultScreen =
document.getElementById("finalVault");







// ==========================================
// TRACK VAULT STATE
// ==========================================


let vaultOpened = false;







// ==========================================
// WATCH FOR COMPLETION
// ==========================================


// We override the existing function
// so puzzle completion triggers animation.


const originalCompletePuzzle =
completePuzzle;



completePuzzle = function(type){


originalCompletePuzzle(type);



updateVaultVisuals();



checkVaultReady();



};







// ==========================================
// UPDATE TERMINALS
// ==========================================


function updateVaultVisuals(){



terminals.forEach(terminal=>{


let type =
terminal.dataset.puzzle;



if(progress[type]){


let light =

terminal.querySelector(
".terminal-light"
);



light.style.background =
"#00ff88";


light.style.boxShadow =
"0 0 20px #00ff88";



terminal.style.borderColor =
"#00ff88";



}



});



updateBolts();



}








// ==========================================
// BOLTS
// ==========================================


function updateBolts(){


let unlocked = 0;



if(progress.cipher)
unlocked++;


if(progress.memory)
unlocked++;


if(progress.quiz)
unlocked++;




bolts.forEach((bolt,index)=>{


if(index < unlocked){


bolt.style.opacity="0";


bolt.style.transform=
"scale(0)";



}



});



}







// ==========================================
// VAULT CHECK
// ==========================================



function checkVaultReady(){



if(

progress.cipher &&

progress.memory &&

progress.quiz &&

!vaultOpened

){


vaultOpened=true;



setTimeout(()=>{


beginVaultSequence();



},1500);



}



}









// ==========================================
// OPENING SEQUENCE
// ==========================================



function beginVaultSequence(){



finalVaultScreen
.classList
.remove("hidden");



finalVaultScreen.innerHTML=`

<h1>
RECIPIENT VERIFIED
</h1>


<p>
ALL MEMORY LOCKS ACCEPTED
</p>


<div class="verification">

WELCOME,

<br><br>

${RECIPIENT_NAME}

</div>


`;





setTimeout(()=>{


finalVaultScreen.innerHTML=`

<h1>
VAULT UNLOCKING
</h1>


<p>
REMOVING SECURITY BOLTS...
</p>


`;



unlockAnimation();



},3500);



}







// ==========================================
// ANIMATION
// ==========================================



function unlockAnimation(){



vault.classList.add(
"unlocking"
);



bolts.forEach(bolt=>{


bolt.style.opacity="0";


});



setTimeout(()=>{


vault.classList.add(
"opened"
);



showArchive();



},4000);



}








// ==========================================
// FINAL ARCHIVE
// ==========================================



function showArchive(){



finalVaultScreen.innerHTML=

`

<h1>
ARCHIVE RECOVERED
</h1>


<p>
ONE FINAL MEMORY FOUND
</p>



<button id="recoverLetter">

OPEN MEMORY FILE

</button>


`;





document

.getElementById(
"recoverLetter"
)

.onclick=()=>{


showLetter();



};



}