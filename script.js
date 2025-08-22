let currentPlayer = "X";
let board = Array(9).fill(null);
let isGameOver = false;
let scores = { X: 0, O: 0 };
let names = { X: "Player X", O: "Player O" };

const statusEl = document.getElementById("status");
const resultPanel = document.getElementById('resultPanel');
const resultText = document.getElementById('resultText');
const startPanel = document.getElementById('startPanel');
const nameXEl = document.getElementById('name-x');
const nameOEl = document.getElementById('name-o');
const scoreXEl = document.getElementById('score-x-value');
const scoreOEl = document.getElementById('score-o-value');
const gameArea = document.getElementById('gameArea');
const gridBoard = document.getElementById('gridBoard');
const resetBtn = document.getElementById('btn-reset');
const scoreboard = document.getElementById('scoreboard');

function setStatus(text){
    if(statusEl){ statusEl.textContent = text; }
}

function winningLines(){
    return [
        [0,1,2],[3,4,5],[6,7,8],
        [0,3,6],[1,4,7],[2,5,8],
        [2,4,6],[0,4,8]
    ];
}

function getCells(){
    return Array.from(document.querySelectorAll('.col'));
}

function highlightWinner(indices){
    const cells = getCells();
    indices.forEach(i => cells[i].classList.add('winner'));
}

function checkWinner(){
    for(const [a,b,c] of winningLines()){
        if(board[a] && board[a] === board[b] && board[b] === board[c]){
            isGameOver = true;
            highlightWinner([a,b,c]);
            const winner = board[a];
            scores[winner] += 1;
            updateScoreboard();
            setStatus(`${names[winner]} wins!`);
            showResult(`${names[winner]} wins!`);
            return true;
        }
    }
    if(!board.some(cell => cell === null)){
        isGameOver = true;
        setStatus("It's a draw!");
        showResult("It's a draw!");
        return true;
    }
    return false;
}

function handleclick(el){
    if(isGameOver) return;
    const id = Number(el.id);
    if(board[id] !== null) return;
    board[id] = currentPlayer;
    el.textContent = currentPlayer;
    const ended = checkWinner();
    if(!ended){
        currentPlayer = currentPlayer === "X" ? "O" : "X";
        setStatus(`${currentPlayer}'s turn`);
    }
}

function handleKey(e, el){
    if(e.key === 'Enter' || e.key === ' ' || e.code === 'Space'){
        e.preventDefault();
        handleclick(el);
    }
}

function resetGame(){
    board = Array(9).fill(null);
    currentPlayer = "X";
    isGameOver = false;
    getCells().forEach(cell => { cell.textContent = ""; cell.classList.remove('winner'); });
    setStatus("X's turn");
}

function playAgain(){
    hideResult();
    resetGame();
    showGame();
}

function endSession(){
    hideResult();
    hideGame();
    showStart();
}

function showResult(text){
    if(resultText) resultText.textContent = text;
    if(resultPanel) resultPanel.classList.remove('hidden');
    hideGame();
}

function hideResult(){
    if(resultPanel) resultPanel.classList.add('hidden');
}

function hideGame(){
    if(gameArea) gameArea.style.display = 'none';
    if(gridBoard) gridBoard.style.visibility = 'hidden';
    if(resetBtn) resetBtn.style.display = 'none';
    if(scoreboard) scoreboard.style.display = 'none';
}

function showGame(){
    if(gameArea) gameArea.style.display = '';
    if(gridBoard) gridBoard.style.visibility = 'visible';
    if(resetBtn) resetBtn.style.display = '';
    if(scoreboard) scoreboard.style.display = '';
}

function updateScoreboard(){
    if(scoreXEl) scoreXEl.textContent = String(scores.X);
    if(scoreOEl) scoreOEl.textContent = String(scores.O);
    if(nameXEl) nameXEl.textContent = names.X;
    if(nameOEl) nameOEl.textContent = names.O;
}

function startGame(){
    const inputX = document.getElementById('input-name-x');
    const inputO = document.getElementById('input-name-o');
    const xName = inputX && inputX.value.trim() ? inputX.value.trim() : 'Player X';
    const oName = inputO && inputO.value.trim() ? inputO.value.trim() : 'Player O';
    names = { X: xName, O: oName };
    updateScoreboard();
    resetGame();
    showGame();
    if(startPanel) startPanel.classList.add('hidden');
    setStatus(`${names[currentPlayer]}'s turn (${currentPlayer})`);
}

function showStart(){
    if(startPanel) startPanel.classList.remove('hidden');
    setStatus('Press Start to play');
}

// Init: hide game until start
hideGame();
showStart();

