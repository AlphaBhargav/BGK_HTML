
// GET HTML ELEMENTS

const cells = document.querySelectorAll(".cell");

const statusText = document.getElementById("status");

const scoreX = document.getElementById("scoreX");
const scoreO = document.getElementById("scoreO");
const scoreDraw = document.getElementById("scoreDraw");

const restartBtn = document.getElementById("restartBtn");
const resetBtn = document.getElementById("resetBtn");

const twoPlayerBtn = document.getElementById("twoPlayerBtn");
const computerBtn = document.getElementById("computerBtn");


// GAME VARIABLES

let currentPlayer = "X";
let gameActive = true;

let gameMode = "twoPlayer";

let gameBoard = ["", "", "", "", "", "", "", "", ""];

let scores = {
    X: 0,
    O: 0,
    draw: 0
};


// WINNING COMBINATIONS

const winningCombinations = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];


// CELL CLICK EVENTS

cells.forEach(function(cell) {

    cell.addEventListener("click", function() {

        const index = Number(cell.dataset.index);

        makeMove(index);

    });

});


// MAKE A MOVE

function makeMove(index) {

    if (!gameActive || gameBoard[index] !== "") {
        return;
    }

    if (gameMode === "computer" && currentPlayer === "O") {
        return;
    }

    placeMove(index);

    if (!gameActive) return;

    if (gameMode === "computer") {

        statusText.textContent = "COMPUTER IS THINKING...";

        // Computer makes its move
        setTimeout(computerMove, 500);

    }

}


// PLACE X OR O ON BOARD

function placeMove(index) {

    gameBoard[index] = currentPlayer;

    cells[index].textContent = currentPlayer;

    cells[index].classList.add(currentPlayer.toLowerCase());

    cells[index].disabled = true;

    checkWinner();

}


// CHECK WINNER

function checkWinner() {

    let winningCombination = null;

    for (let combination of winningCombinations) {

        const [a, b, c] = combination;

        if (
            gameBoard[a] !== "" &&
            gameBoard[a] === gameBoard[b] &&
            gameBoard[b] === gameBoard[c]
        ) {

            winningCombination = combination;

            break;

        }

    }

    if (winningCombination !== null) {

        gameActive = false;

        scores[currentPlayer]++;

        updateScores();

        winningCombination.forEach(function(index) {

            cells[index].classList.add("winner");

        });

        if (gameMode === "computer" && currentPlayer === "O") {
            statusText.textContent = "🤖 COMPUTER WINS!";
        } else {
            statusText.textContent =
                "🎉 PLAYER " + currentPlayer + " WINS!";
        }

        return;

    }

    // CHECK DRAW

    if (!gameBoard.includes("")) {

        gameActive = false;

        scores.draw++;

        updateScores();

        statusText.textContent = "🤝 IT'S A DRAW!";

        return;

    }

    // SWITCH PLAYER

    currentPlayer = currentPlayer === "X" ? "O" : "X";

    if (gameMode === "computer" && currentPlayer === "O") {
        statusText.textContent = "COMPUTER'S TURN";
    } else {
        statusText.textContent =
            "PLAYER " + currentPlayer + "'S TURN";
    }

}


// COMPUTER LOGIC

function computerMove() {

    if (!gameActive || currentPlayer !== "O") {
        return;
    }

    let move = findBestMove("O");

    // Try to block player's winning move

    if (move === -1) {
        move = findBestMove("X");
    }

    // Otherwise choose the center if available

    if (move === -1 && gameBoard[4] === "") {
        move = 4;
    }

    // Otherwise choose a corner

    if (move === -1) {

        const corners = [0, 2, 6, 8];

        const availableCorners = corners.filter(
            index => gameBoard[index] === ""
        );

        if (availableCorners.length > 0) {
            move = availableCorners[
                Math.floor(Math.random() * availableCorners.length)
            ];
        }
    }

    // Otherwise choose any empty cell

    if (move === -1) {

        const available = [];

        gameBoard.forEach(function(value, index) {

            if (value === "") {
                available.push(index);
            }

        });

        if (available.length > 0) {
            move = available[
                Math.floor(Math.random() * available.length)
            ];
        }
    }

    if (move !== -1) {
        placeMove(move);
    }

}


// FIND A WINNING OR BLOCKING MOVE

function findBestMove(player) {

    for (let combination of winningCombinations) {

        const [a, b, c] = combination;

        const values = [
            gameBoard[a],
            gameBoard[b],
            gameBoard[c]
        ];

        if (
            values.filter(value => value === player).length === 2 &&
            values.includes("")
        ) {

            if (gameBoard[a] === "") return a;
            if (gameBoard[b] === "") return b;
            if (gameBoard[c] === "") return c;

        }

    }

    return -1;

}


// UPDATE SCOREBOARD

function updateScores() {

    scoreX.textContent = scores.X;
    scoreO.textContent = scores.O;
    scoreDraw.textContent = scores.draw;

}


// RESTART ROUND

function restartGame() {

    gameBoard = ["", "", "", "", "", "", "", "", ""];

    currentPlayer = "X";

    gameActive = true;

    cells.forEach(function(cell) {

        cell.textContent = "";

        cell.disabled = false;

        cell.classList.remove("x", "o", "winner");

    });

    statusText.textContent = "PLAYER X'S TURN";

}


// RESET SCORES

function resetScores() {

    scores.X = 0;
    scores.O = 0;
    scores.draw = 0;

    updateScores();

    restartGame();

}


// CHANGE GAME MODE

function changeMode(mode) {

    gameMode = mode;

    twoPlayerBtn.classList.toggle(
        "active", mode === "twoPlayer"
    );

    computerBtn.classList.toggle(
        "active", mode === "computer"
    );

    restartGame();

}


// BUTTON EVENTS

restartBtn.addEventListener("click", restartGame);

resetBtn.addEventListener("click", resetScores);

twoPlayerBtn.addEventListener("click", function() {
    changeMode("twoPlayer");
});

computerBtn.addEventListener("click", function() {
    changeMode("computer");
});


// KEYBOARD CONTROLS

document.addEventListener("keydown", function(event) {

    if (event.key >= "1" && event.key <= "9") {

        makeMove(Number(event.key) - 1);

    }

});

