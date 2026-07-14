/* =====================================================
   PROJECT HEARTLOCK

   KNOWLEDGE VERIFICATION SYSTEM

===================================================== */



// ==========================================
// ELEMENTS
// ==========================================


const quizQuestion =
document.getElementById("quizQuestion");


const quizAnswers =
document.getElementById("quizAnswers");


const quizMessage =
document.getElementById("quizMessage");






// ==========================================
// STATE
// ==========================================


let currentQuestion = 0;

let quizScore = 0;

let quizStarted = false;

let quizSolved = false;







// ==========================================
// START QUIZ WHEN OPENED
// ==========================================


document
.querySelector('[data-open="quizScreen"]')
.addEventListener(

"click",

()=>{


if(!quizStarted && !quizSolved){

startQuiz();

}

}

);







// ==========================================
// START
// ==========================================


function startQuiz(){


quizStarted=true;

currentQuestion=0;

quizScore=0;


quizMessage.innerHTML=
"SCANNING MEMORY DATABASE...";


setTimeout(()=>{


loadQuestion();


},1200);



}







// ==========================================
// LOAD QUESTION
// ==========================================


function loadQuestion(){



let question =

QUIZ_QUESTIONS[currentQuestion];



quizQuestion.innerHTML =

`
QUESTION ${currentQuestion + 1}
/
${QUIZ_QUESTIONS.length}

<br><br>

${question.question}

`;



quizAnswers.innerHTML="";



question.answers.forEach(

(answer,index)=>{


let button =

document.createElement("button");



button.classList.add(
"quizOption"
);



button.innerHTML =
answer;



button.onclick = ()=>{


checkAnswer(index);


};



quizAnswers.appendChild(button);



}

);



}







// ==========================================
// CHECK ANSWER
// ==========================================



function checkAnswer(answer){



let correct =

QUIZ_QUESTIONS[currentQuestion]
.correct;



let buttons =

document.querySelectorAll(
".quizOption"
);



buttons.forEach(button=>{

button.disabled=true;

});



if(answer === correct){



quizScore++;


quizMessage.innerHTML=

"✓ VERIFIED";


}

else{


quizMessage.innerHTML=

"✕ INCORRECT MEMORY";


}



setTimeout(()=>{


nextQuestion();



},1000);



}







// ==========================================
// NEXT
// ==========================================


function nextQuestion(){



currentQuestion++;



if(

currentQuestion >=

QUIZ_QUESTIONS.length

){



finishQuiz();



return;

}



quizMessage.innerHTML="";


loadQuestion();



}







// ==========================================
// FINISH
// ==========================================



function finishQuiz(){



let required =

QUIZ_QUESTIONS.length;



if(quizScore === required){



quizSolved=true;


quizMessage.innerHTML=

`
RECIPIENT VERIFIED

<br><br>

KNOWLEDGE LOCK CLEARED
`;



completePuzzle("quiz");



}

else{


quizMessage.innerHTML=

`
VERIFICATION FAILED

<br>

RESTARTING...
`;



setTimeout(()=>{


startQuiz();


},2000);



}



}