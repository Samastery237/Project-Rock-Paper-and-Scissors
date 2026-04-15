// Keep your score variables and selectors as they are
let humanScore = 0;
let computerScore = 0;

const humanScoreDisplay = document.querySelector("#human-score");
const computerScoreDisplay = document.querySelector("#computer-score");
const resultMessage = document.querySelector("#results-message");

const rockBtn = document.querySelector("#rock");
const paperBtn = document.querySelector("#paper");
const scissorsBtn = document.querySelector("#scissors");

function getComputerChoice() {
    const choices = ["rock", "paper", "scissors"];
    return choices[Math.floor(Math.random() * 3)];
}

function playRound(humanChoice) {
    if (humanScore === 5 || computerScore === 5) return;

    const computerChoice = getComputerChoice();

    if (humanChoice === computerChoice) {
        resultMessage.textContent = `Tie! Both chose ${humanChoice}`;
    } else if (
        (humanChoice === "rock" && computerChoice === "scissors") ||
        (humanChoice === "paper" && computerChoice === "rock") ||
        (humanChoice === "scissors" && computerChoice === "paper")
    ) {
        humanScore++;
        resultMessage.textContent = `Point for you! ${humanChoice} beats ${computerChoice}`;
    } else {
        computerScore++;
        resultMessage.textContent = `Point for Computer! ${computerChoice} beats ${humanChoice}`;
    }

    humanScoreDisplay.textContent = humanScore;
    computerScoreDisplay.textContent = computerScore;

    checkWinner();
}

function checkWinner() {
    if (humanScore === 5) {
        resultMessage.textContent = "Victory! You won the match! 🎉";
    } else if (computerScore === 5) {
        resultMessage.textContent = "Defeat! The machine won this time. 🤖";
    }
}

rockBtn.addEventListener("click", () => playRound("rock"));
paperBtn.addEventListener("click", () => playRound("paper"));
scissorsBtn.addEventListener("click", () => playRound("scissors"));