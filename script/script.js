//utility function
function addClass(elementID){
    const addClass = document.getElementById(elementID);
    const add = addClass.classList.add('hidden')
    return add;
}
function removeClass(elementID){
    const removeClass = document.getElementById(elementID);
    const remove = removeClass.classList.remove('hidden')
    return remove;
}

function randomAlphabet(){
    const alphabet ='abcdefghijklmnopqrstuvwxyz';
    const alphabetArray = alphabet.split('');
    
    const randomNumber = Math.random()*26;
    const randomIndex = Math.round(randomNumber);
    const randomAlphabet = alphabetArray[randomIndex];
    return randomAlphabet;

}
