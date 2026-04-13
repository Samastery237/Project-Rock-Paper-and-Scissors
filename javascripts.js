let humanScore = 0;
let computerScore = 0;

const humanScoreDisplay = document.querySelector("#human-score");
const computerScoreDisplay = document.querySelector("#computer-score");
const resultMessage = document.querySelector("#results-message");
const startBtn = document.querySelector("#start-btn");

function getComputerChoice() {
    const choices = ["rock", "paper", "scissors"];
    const randomNum = Math.floor(Math.random() * 3);
    return choices[randomNum];
}

// 4. Logic for One Round
function playRound(humanChoice, computerChoice) {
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
}

function playGame() {
    // Reset scores for a new game
    humanScore = 0;
    computerScore = 0;
    humanScoreDisplay.textContent = 0;
    computerScoreDisplay.textContent = 0;

    for (let i = 0; i < 5; i++) {
        let entry = prompt(`Round ${i + 1}: Enter rock, paper, or scissors:`);
        let humanSelection = entry ? entry.toLowerCase() : "";
        let computerSelection = getComputerChoice();
        
        playRound(humanSelection, computerSelection);
    }

    if (humanScore > computerScore) {
        resultMessage.textContent = "Victory! You won the match! 🎉";
    } else if (humanScore < computerScore) {
        resultMessage.textContent = "Defeat! The machine won this time. 🤖";
    } else {
        resultMessage.textContent = "It's a total Draw! 🤝";
    }
}

startBtn.addEventListener("click", playGame);