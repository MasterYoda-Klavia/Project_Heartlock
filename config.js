/* =====================================================
   PROJECT HEARTLOCK
   PERSONAL CONFIGURATION FILE

   Edit this file to personalize the experience.

===================================================== */



// ==========================================
// RECIPIENT
// ==========================================


const RECIPIENT_NAME = "Cora Freemyer";





// ==========================================
// CIPHER PUZZLE
// ==========================================


// The keyword she must discover/type

const CIPHER_KEYWORD = "Cora";


// The encrypted message shown initially

const CIPHER_MESSAGE = 
"XLMW MW E WIGVIX QIQQSVI";


// The decoded message after success

const CIPHER_DECODED =
"GOD REALLY LED ME TO THE PERFECT WOMAN";






// ==========================================
// MEMORY PUZZLE
// ==========================================


// Number of glowing squares

const MEMORY_DIFFICULTY = 12;


// How long the pattern appears

const MEMORY_SHOW_TIME = 5000;








// ==========================================
// QUIZ PUZZLE
// ==========================================


// Change these questions however you want.
// correct = answer position starting at 0
//
// Example:
// 0 = first answer
// 1 = second answer
// 2 = third answer
// 3 = fourth answer


const QUIZ_QUESTIONS = [


{
question:
"What is my favorite color?",

answers:
[
"Blue",
"Purple",
"Green",
"Orange"
],

correct:3

},



{
question:
"What is my favorite food?",

answers:
[
"Pitagitis",
"Sushi",
"Steak",
"Pasta"
],

correct:0

},




{
question:
"What is my favorite person?",

answers:
[
"My brother",
"Cora Freemyer",
"My sister",
"My dad"
],

correct:1

},




{
question:
"What is my favorite game?",

answers:
[
"Portal",
"Halo",
"Call of Duty",
"Minecraft"
],

correct:3

},




{
question:
"What is my favorite car?",

answers:
[
"Toyota Supra",
"Ford Mustang",
"Chevy Corvette",
"Dodge Challenger"
],

correct:1

}



];









// ==========================================
// LOVE LETTER
// ==========================================


// This will appear after the vault opens.


const LOVE_LETTER = `Mi Amore,

I was so nervous to ask you out. But I am so glad I did. To be completely honest, I never had any doubt you were the one for me, but I was 
scared out of my mind to think I could ever manage to get someone like you to go out with me.

When you said yes, I do don't think I really understood what that meant. What it meant to be so utterly in love. Completely lost in your
love. But even still, even not knowing all of that, I nearly forgot how to speak. Nearly. I was so surprised, I forgot to ask for your 
phone number, which is why you had to suggest it.

There are so many things I could say, but to be honest, none of it would come close to how I feel. Your love is all I need, mi amore.
You have quickly become someone who I have the greatest respect for, and hold in the highest regard. I want to honor you with my words and my 
actions, and I hope that every day you feel cherished, loved, adored, cared for, overly spoiled, and supported.


You are my favorite person,
my favorite adventure,
and my favorite part of every day.


Thank you for being you.


I love you, mi amore ❤️

    -Dorkazoid`;







// ==========================================
// SAVE DATA
// ==========================================


const DEFAULT_PROGRESS = {


cipher:false,

memory:false,

quiz:false


};
