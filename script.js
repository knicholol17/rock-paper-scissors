// play 1 full game of rock, paper, scissors  
function playGame() {
// initialize human & computer scores at 0
let humanScore = 0;
let computerScore = 0;

// play 5 rounds to complete 1 game
for (let i = 0; i < 5; i++) {
    // computer randomly chooses rock, paper, or scissors
    function getComputerChoice() {
        let randomNumber = Math.floor(Math.random() * 3) + 1;     
        if (randomNumber === 1) {
            return "rock";
        } else if (randomNumber === 2) {
            return "paper";
        } else {
            return "scissors";
        }
    }

    // prompt user to input rock, paper, or scissors -- case in-sensitive
    function getHumanChoice() {
        let humanInput = prompt("Choose rock, paper, or scissors:").toLowerCase();
        return humanInput;
    }
    
    // output human & computer choice
    const humanChoice = getHumanChoice();
    const computerChoice = getComputerChoice();
        console.log(humanChoice);
        console.log(computerChoice);

    // take computer choice and compare to human input
        // rock beats scissors / paper beats rock / scissors beat paper 
        // keep track of scores & declare who won each round
    function playRound() {
        if (humanChoice === "rock" && computerChoice === "paper") {
            console.log("You lose! Paper beats rock.");
            computerScore++;
        } else if (humanChoice === "rock" && computerChoice === "scissors") {
            console.log("You win! Rock beats scissors.");
            humanScore++;
        } else if (humanChoice === "paper" && computerChoice === "rock") {
            console.log("You win! Paper beats rock.");
            humanScore++;
        } else if (humanChoice === "paper" && computerChoice === "scissors") {
            console.log("You lose! Scissors beats paper.");
            computerScore++;
        } else if (humanChoice === "scissors" && computerChoice === "rock") {
            console.log("You lose! Rock beats scissors.");
            computerScore++;
        } else if (humanChoice === "scissors" && computerChoice === "paper") {
            console.log("You win! Scissors beats paper.");
            humanScore++;
        } else {
            console.log("It's a tie! Nobody wins.")
        }
    }
    // output human & computer scores
    playRound(); {
    console.log("Your score: " + humanScore + "  Computer score: " + computerScore);
    }     
}

    // declare game winner after 5 rounds
    if (humanScore < computerScore) {
        console.log("Oops, sorry!! You lose!");
    } else if (humanScore > computerScore) {
    console.log("Congratulations!! You win!");
    } else {
        console.log("It's a tie! Guess you gotta play again...");
    }

}

playGame();