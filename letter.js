/* =====================================================
   PROJECT HEARTLOCK

   FINAL LOVE LETTER SYSTEM

===================================================== */



function showLetter(){


const finalVault =
document.getElementById("finalVault");



let letter = LOVE_LETTER;



// Highlight important memories

letter = letter

.replace(
/Mi Amore/gi,
'<span class="highlight-amore">Mi Amore</span>'
)


.replace(
/love/gi,
'<span class="highlight-love">$&</span>'
)


.replace(
/favorite person/gi,
'<span class="highlight-special">$&</span>'
)


.replace(
/favorite adventure/gi,
'<span class="highlight-special">$&</span>'
)


.replace(
/cherished, loved, adored, cared for, overly spoiled, and supported/gi,

'<span class="highlight-care">$&</span>'
);





// Separate signature

letter = letter.replace(

/-Dorkazoid/,

'<span class="signature">-Dorkazoid</span>'

);





finalVault.innerHTML = `


<h1>
MEMORY RECOVERED
</h1>


<p>
OPENING CLASSIFIED FILE...
</p>


<div id="letterContainer">

${letter.replace(/\n/g,"<br>")}

</div>


`;



typeLetter();

}








// ==========================================
// TYPEWRITER EFFECT
// ==========================================


function typeLetter(){

    const container =
    document.getElementById("letterContainer");


    // Grab the formatted HTML

    const formattedHTML =
    container.innerHTML;


    // Clear it briefly for the reveal

    container.innerHTML = "";


    setTimeout(()=>{


        container.innerHTML =
        formattedHTML;


    },300);


}