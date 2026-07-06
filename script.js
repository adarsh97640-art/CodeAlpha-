// ==========================
// Tic Tac Toe Game
// ==========================

const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const restartBtn = document.getElementById("restartBtn");

const xScore = document.getElementById("xScore");
const oScore = document.getElementById("oScore");
const drawScore = document.getElementById("drawScore");

let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let gameActive = true;

let xWins = 0;
let oWins = 0;
let draws = 0;

// Winning combinations
const winningConditions = [
    [0,1,2],
    [3,4,5],
    [6,7,8],

    [0,3,6],
    [1,4,7],
    [2,5,8],

    [0,4,8],
    [2,4,6]
];

// ==========================
// Cell Click
// ==========================

cells.forEach(cell => {
    cell.addEventListener("click", cellClicked);
});

restartBtn.addEventListener("click", restartGame);

function cellClicked() {

    const index = this.dataset.index;

    if(board[index] !== "" || !gameActive){
        return;
    }

    board[index] = currentPlayer;
    this.textContent = currentPlayer;
    this.classList.add(currentPlayer.toLowerCase());

    checkWinner();
}

// ==========================
// Check Winner
// ==========================

function checkWinner(){

    let roundWon = false;

    for(let condition of winningConditions){

        const a = condition[0];
        const b = condition[1];
        const c = condition[2];

        if(board[a] === "" || board[b] === "" || board[c] === ""){
            continue;
        }

        if(board[a] === board[b] && board[b] === board[c]){

            roundWon = true;

            cells[a].classList.add("winner");
            cells[b].classList.add("winner");
            cells[c].classList.add("winner");

            break;
        }

    }

    if(roundWon){

        statusText.textContent = `🎉 Player ${currentPlayer} Wins!`;

        gameActive = false;

        if(currentPlayer === "X"){
            xWins++;
            xScore.textContent = xWins;
        }else{
            oWins++;
            oScore.textContent = oWins;
        }

        return;

    }

    if(!board.includes("")){

        statusText.textContent = "🤝 Match Draw!";

        draws++;
        drawScore.textContent = draws;

        gameActive = false;

        return;
    }

    currentPlayer = currentPlayer === "X" ? "O" : "X";

    statusText.textContent = `Player ${currentPlayer}'s Turn`;

}

// ==========================
// Restart Game
// ==========================

function restartGame(){

    board = ["","","","","","","","",""];

    currentPlayer = "X";

    gameActive = true;

    statusText.textContent = "Player X's Turn";

    cells.forEach(cell =>{

        cell.textContent = "";

        cell.classList.remove("winner");
        cell.classList.remove("x");
        cell.classList.remove("o");

    });

}