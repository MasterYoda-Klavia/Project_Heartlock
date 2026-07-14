/* =====================================================
   PROJECT HEARTLOCK

   CIPHER PUZZLE SYSTEM

===================================================== */



// ==========================================
// ELEMENTS
// ==========================================


const cipherInput =
document.getElementById("cipherInput");


const decodeButton =
document.getElementById("decodeButton");


const cipherText =
document.getElementById("cipherText");


const cipherMessage =
document.getElementById("cipherMessage");






// ==========================================
// INTERNAL STATE
// ==========================================


let cipherSolved = false;





// ==========================================
// INITIALIZE DISPLAY
// ==========================================


cipherText.innerHTML =
CIPHER_MESSAGE;






// ==========================================
// BUTTON
// ==========================================


decodeButton.addEventListener(

"click",

()=>{


if(cipherSolved){

return;

}



let attempt =

cipherInput.value
.trim()
.toLowerCase();



if(attempt === CIPHER_KEYWORD.toLowerCase()){


solveCipher();



}

else{


failCipher();


}



}

);







// ==========================================
// SUCCESS
// ==========================================



function solveCipher(){



cipherSolved=true;


cipherMessage.innerHTML =
"DECRYPTING MEMORY...";



animateDecode();



}








function animateDecode(){


let text =
CIPHER_DECODED;



cipherText.innerHTML="";



let index=0;



let interval=setInterval(()=>{



cipherText.innerHTML +=

text[index];



index++;



if(index>=text.length){


clearInterval(interval);



setTimeout(()=>{


cipherMessage.innerHTML =

"✓ CIPHER LOCK CLEARED";


completePuzzle("cipher");



},800);



}



},80);



}








// ==========================================
// FAILURE
// ==========================================



function failCipher(){



cipherMessage.innerHTML =

"ACCESS DENIED";



cipherText.classList.add(
"error"
);



scrambleText();



setTimeout(()=>{


cipherText.classList.remove(
"error"
);



},500);



}







function scrambleText(){



let characters =

"ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";



let output="";



for(let i=0;i<25;i++){


output +=

characters[

Math.floor(

Math.random()

*

characters.length

)

];



if(i%5===4){

output += " ";

}


}



cipherText.innerHTML =
output;



}