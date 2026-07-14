/* =====================================================
   PROJECT HEARTLOCK

   MEMORY MATRIX PUZZLE

===================================================== */



// ==========================================
// ELEMENTS
// ==========================================


const memoryGrid =
document.getElementById("memoryGrid");


const memoryInstruction =
document.getElementById("memoryInstruction");


const memorySubmit =
document.getElementById("memorySubmit");


const memoryMessage =
document.getElementById("memoryMessage");





// ==========================================
// SETTINGS
// ==========================================


const GRID_SIZE = 5;

const TOTAL_CELLS = GRID_SIZE * GRID_SIZE;


// Number of lights

const LIGHT_COUNT = 8;



let pattern = [];

let playerPattern = [];

let memorySolved = false;

let acceptingInput = false;









// ==========================================
// CREATE GRID
// ==========================================


function createMemoryGrid(){


memoryGrid.innerHTML="";


memoryGrid.style.gridTemplateColumns =
`repeat(${GRID_SIZE}, 1fr)`;


for(let i=0;i<TOTAL_CELLS;i++){


let cell =
document.createElement("div");


cell.classList.add(
"memoryCell"
);



cell.dataset.index=i;



cell.addEventListener(
"click",
()=>selectCell(i,cell)
);



memoryGrid.appendChild(cell);



}



}



createMemoryGrid();









// ==========================================
// OPEN MEMORY PUZZLE
// ==========================================


document
.querySelector('[data-open="memoryScreen"]')
.addEventListener(

"click",

()=>{


if(!memorySolved){

startMemoryGame();

}

}

);









// ==========================================
// START GAME
// ==========================================


function startMemoryGame(){


pattern=[];

playerPattern=[];

acceptingInput=false;



memoryMessage.innerHTML="";


memoryInstruction.innerHTML=

"OBSERVE THE PATTERN";



clearGrid();



generatePattern();



showPattern();



}









// ==========================================
// GENERATE RANDOM PATTERN
// ==========================================


function generatePattern(){



while(pattern.length < LIGHT_COUNT){



let number =

Math.floor(

Math.random()*TOTAL_CELLS

);



if(!pattern.includes(number)){


pattern.push(number);


}



}



}









// ==========================================
// SHOW PATTERN
// ==========================================


function showPattern(){



acceptingInput=false;


clearGrid();



let cells =

document.querySelectorAll(
".memoryCell"
);



pattern.forEach(index=>{


cells[index]
.classList.add(
"active"
);



});




setTimeout(()=>{


clearGrid();


playerPattern=[];


memoryInstruction.innerHTML=

"RECREATE THE MEMORY";


acceptingInput=true;



},1500);



}









// ==========================================
// PLAYER INPUT
// ==========================================


function selectCell(index,cell){



if(!acceptingInput ||
memorySolved){

return;

}




if(playerPattern.includes(index)){


playerPattern =

playerPattern.filter(

item=>item!==index

);



cell.classList.remove(
"active"
);



}

else{


playerPattern.push(index);


cell.classList.add(
"active"
);



}



}









// ==========================================
// SUBMIT
// ==========================================


memorySubmit.addEventListener(

"click",

()=>{


if(!acceptingInput){

return;

}



checkMemory();



}

);









// ==========================================
// CHECK ANSWER
// ==========================================


function checkMemory(){



acceptingInput=false;



let correct =

pattern.length ===

playerPattern.length &&


pattern.every(

item=>

playerPattern.includes(item)

);





if(correct){



memorySolved=true;



memoryInstruction.innerHTML=

"MEMORY VERIFIED";



memoryMessage.innerHTML=

"✓ MEMORY LOCK CLEARED";



flashSuccess();



completePuzzle("memory");



}

else{



memoryMessage.innerHTML=

"MEMORY MISMATCH";



flashFailure();



// Remove wrong attempt

clearGrid();


playerPattern=[];



setTimeout(()=>{


showPattern();



},1000);



}



}









// ==========================================
// CLEAR GRID
// ==========================================


function clearGrid(){


document
.querySelectorAll(
".memoryCell"
)
.forEach(cell=>{


cell.classList.remove(
"active"
);



});



}









// ==========================================
// VISUAL EFFECTS
// ==========================================


function flashSuccess(){



memoryGrid.classList.add(
"success"
);



setTimeout(()=>{


memoryGrid.classList.remove(
"success"
);



},700);



}






function flashFailure(){



memoryGrid.classList.add(
"failure"
);



setTimeout(()=>{


memoryGrid.classList.remove(
"failure"
);



},700);



}
