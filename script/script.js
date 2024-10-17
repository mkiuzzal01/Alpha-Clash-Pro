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
function setBackgroundColor(elementID){
    const getID = document.getElementById(elementID);
    const setBackgroundColor = getID.classList.add('bg-orange-400');
    return setBackgroundColor;
}

function removeBackgroundColor(elementID){
    const getID = document.getElementById(elementID);
    const removeBackgroundColor = getID.classList.remove('bg-orange-400');
    return removeBackgroundColor;
}

function getElementValue(value){
    const element = document.getElementById(value);
    const ElementValue = element.innerText;
    const newValue = parseInt(ElementValue);
    return newValue;
}
function setElementValue(element,value){
    const setElementValue = document.getElementById(element);
    setElementValue.innerText = value;
}


//those function actually working inside the game;
function keyPress(event){
    const gamerPressKey = event.key;

    if(gamerPressKey === 'Enter'){
        playNow();
    }else if (gamerPressKey === 'Escape'){
        gameOver();
    }

}
document.addEventListener('keyup',keyPress);

//open game interface
function playNow(){
//hide everything without playground
  addClass('paly');
  addClass('scoreBoard');

//initial value before start game
  setElementValue('life',5);
  setElementValue('score',0);

  removeClass('palyGround');
//   gameLoop();


}

//Play ground
function gameLoop(){
    const showElement = document.getElementById('showElement');
    const show = showElement.innerText = randomAlphabet();
    setBackgroundColor(show);
   
}

