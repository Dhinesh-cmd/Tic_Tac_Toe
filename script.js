const cells = document.querySelectorAll('.cell');
const titleHeader = document.querySelector('.titleHeader');
const xPlayerDisplay = document.querySelector('#xPlayerDisplay');
const oPlayerDisplay = document.querySelector('#oPlayerDisplay');
const restartBtn = document.querySelector('#restartBtn');

// Initialize variable for the game

let player = 'X';
let isPauseGame = false;
let isGameStart = false;

// Function Choose player

function choosePlayer(selectPlayer){
    if(!isGameStart){
        player = selectPlayer;
    }
    if(player == 'X'){
        xPlayerDisplay.classList.add('player-active');
        oPlayerDisplay.classList.remove('player-active');
    }
    else{
        oPlayerDisplay.classList.add('player-active');
        xPlayerDisplay.classList.remove('player-active');  
    }
}

// Set Array of Win condition

const inputCells = [ '', '', '',
                     '', '', '',
                     '', '', ''];

// Array of win conditions

const winConditions = [
    [0,1,2],[3,4,5],[6,7,8], // rows
    [0,3,6],[1,4,7],[2,5,8], // columns
    [0,4,8],[2,4,6] // Diagonals
]

// Click Events to each cells

//singlPlayercall

function singlePlayerCall(){
    cells.forEach((cell, index) =>{
    cell.addEventListener('click', ()=> tapCell(cell, index));
})
function tapCell(cell, index){

    // To check the cell is empty and the game isnt pause
    if(cell.textContent == '' && !isPauseGame){
        isGameStart = true;
        updateCell(cell, index)
        restartBtn.style.visibility = 'visible';
        // Do the Random move like opponent
        if(!checkWinner()){
            changePlayer();
            singlePlayer()
        }
    }

}
}

// Multiplayer call
function multiPlayerCall(){
    cells.forEach((cell, index) =>{
    cell.addEventListener('click', ()=> tapCell(cell, index));
})
function tapCell(cell, index){

    // To check the cell is empty and the game isnt pause
    if(cell.textContent == '' && !isPauseGame){
        isGameStart = true;
        updateCell(cell, index)
        restartBtn.style.visibility = 'visible';
        // Do the Random move like opponent
        if(!checkWinner()){
            changePlayer();        
        }
    }

}
}

function updateCell(cell, index){
    cell.textContent = player;
    inputCells[index] = player;
    if(player == 'X'){
        cell.style.color = '#1892EA';
    }
    else{
        cell.style.color = '#A737FF';
    }
}

function changePlayer(){
    player = (player == 'X') ? 'O' : 'X';
}

// Single Player
function singlePlayer(){
    isPauseGame = true;
    setTimeout(()=>{
        let randomIndex
        do{
            randomIndex = Math.floor(Math.random()*inputCells.length)
        }
        while(inputCells[randomIndex] != '')
            updateCell(cells[randomIndex], randomIndex, player)
        if(!checkWinner()){
            changePlayer()
            isPauseGame = false;
            return
        }
    },1000)
}

function checkWinner(){
    for (const[a,b,c] of winConditions){
        if(inputCells [a] == player &&
           inputCells [b] == player &&
           inputCells [c] == player
        ) {
           declareWinner([a,b,c])
           return true; 
        }
    }

    // To check for draw
     if(inputCells.every(cell => cell != '')){
        declareDraw();
        return true
    }
}

// Single Player

function declareWinner(winningIndices){
    titleHeader.textContent = `${player} Win 🤗`;
    isPauseGame = true;

    // Highlight the winning row
    winningIndices.forEach((index) =>{
        cells[index].style.background = '#2A2343'
        cells[index].style.textShadow =
    "0 0 1px #2A2343, 0 0 25px #A737FF, 0 0 10px #1892EA";
    })

    // restart btn visible
}

function declareDraw(){
    titleHeader.textContent = "It's Draw 🤝"
    isPauseGame = true;
}
restartBtn.addEventListener('click', ()=>{
    restartBtn.style.visibility = 'hidden';
    inputCells.fill('');
    oPlayerDisplay.classList.remove('player-active');
    xPlayerDisplay.classList.add('player-active');
    cells.forEach(cell =>{
        cell.textContent = '';
        cell.style.background = '';
        cell.style.textShadow = '';
        player = 'X';
    })
    isPauseGame = false;
    isGameStart = false;
    titleHeader.textContent = 'Choose';
})


const singlePlayerBtn = document.querySelector('#singlePlayer');
const multiPlayerBtn = document.querySelector('#multiPlayer');

const selectDiv = document.querySelector('.chooseGameType');
const gameArea = document.querySelector('.gameArea');

const changeMode = document.querySelector('.changeMode');

singlePlayerBtn.addEventListener('click', ()=>{
    singlePlayerCall();
    selectDiv.style.visibility = 'hidden';
    selectDiv.style.animation = 'slideUp 0.8s ease forwards';
    selectDiv.style.height = '0px';
    selectDiv.style.marginBottom = '0px';
    setTimeout(()=>{
        gameArea.style.visibility = 'visible'
        gameArea.style.animation = 'zoomIn 0.8s ease forwards'
    },100)
})

multiPlayerBtn.addEventListener('click', ()=>{
    multiPlayerCall();
    selectDiv.style.visibility = 'hidden';
    selectDiv.style.animation = 'slideUp 0.8s ease forwards';
    selectDiv.style.height = '0px';
    selectDiv.style.marginBottom = '0px';
    setTimeout(()=>{
        gameArea.style.visibility = 'visible'
        gameArea.style.animation = 'zoomIn 0.8s ease forwards'
    },100)
})

