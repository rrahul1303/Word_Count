let  textarea= document.querySelector("#space");
let charCountDisplay = document.getElementById('charCountDisplay');
let wordCountDisplay= document.getElementById('wordCountDisplay');
let sentenceCount=document.getElementById('sentenceCount');
let paragraphCount=document.getElementById('paragraphCount');

textarea.addEventListener('input', function() {
    charCountDisplay.textContent = textarea.value.length;
    
});

function countWords() {

    // Get the input text value
    let text = textarea.value;
        

    // Initialize the word counter
    let numWords = 0;
    let sentences=0;

    // Loop through the text
    // and count spaces in it 
    for (let i = 0; i < text.length; i++) {
        let currentCharacter = text[i];

        // Check if the character is a space
        if (currentCharacter == " ") {
            numWords += 1;
        }
        else if(currentCharacter == ".") {
             sentences +=1;
        }
    }

    // Add 1 to make the count equal to
    // the number of words 
    // (count of words = count of spaces + 1)
    numWords += 1;

    // Display it as output
    
    wordCountDisplay.innerHTML = numWords;
    sentenceCount.innerHTML=sentences;
}

// textarea.addEventListener('keydown', (event) => {
//     // Check if the pressed key is Enter
//     let paragraph=0;
//     if (event.key === 'Enter') {
//         paragraph+=1;
//         paragraphCount.innerHTML=paragraph;
//         // You can perform your desired action here, e.g., submit a form,
//         // send a message, or prevent the default new line behavior.
        
//         // To prevent the default new line creation in the textarea when Enter is pressed:
//         // event.preventDefault(); 
//     }
   
// });