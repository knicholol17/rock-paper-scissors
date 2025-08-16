// computer randomly chooses rock, paper, or scissors
    // randomly generate a number (1, 2, 3)
let randomNumber = Math.floor(Math.random() * 3) + 1;

    // create function getComputerChoice
        // 1 = rock / 2 = paper / 3 = scissors
    function getComputerChoice(randomNumber) {
        if (randomNumber === 1) {
            return "rock";
        } else if (randomNumber === 2) {
            return "paper";
        } else {
            return "scissors";
        }
    }

// create function getHumanChoice
    // prompt user to input rock, paper, or scissors -- case in-sensitive
let humanInput = prompt("Choose rock, paper, or scissors:").toLowerCase();
    

    // test what the function returns using console.log
    function getHumanChoice(humanInput) {
        return humanInput;
    }

// create 2 new variables = humanScore & computerScore in the global scope / initialize them w/ the value of 0.
let humanScore = 0;
let computerScore = 0;    
    
// create function playRound & define 2 parameters for playRound = humanChoice & computerChoice
const humanChoice = getHumanChoice(humanInput);
const computerChoice = getComputerChoice(randomNumber);

console.log(humanChoice);
console.log(computerChoice);

// keep track of human score vs computer score
    // take computer choice and compare to human input
    
    // rock beats scissors / paper beats rock / scissors beat paper 
    function playRound(humanChoice, computerChoice) {
        if (humanChoice === "rock" && computerChoice === "paper") {
            console.log("You lose! Paper beats rock.");
        } else if (humanChoice === "rock" && computerChoice === "scissors") {
            console.log("You win! Rock beats scissors.");
        } else if (humanChoice === "paper" && computerChoice === "rock") {
            console.log("You win! Paper beats rock.");
        } else if (humanChoice === "paper" && computerChoice === "scissors") {
            console.log("You lose! Scissors beats paper.");
        } else if (humanChoice === "scissors" && computerChoice === "rock") {
            console.log("You lose! Rock beats scissors.");
        } else if (humanChoice === "scissors" && computerChoice === "paper") {
            console.log("You win! Scissors beats paper.");
        } else {
            console.log("It's a tie! Nobody wins.")
        }
    }

    playRound(humanChoice, computerChoice);
    // play a single round a declare a winner -- track who won 


// create function playRound & define 2 parameters for playRound = humanChoice & computerChoice
    // play a single round and declare a winner
    // 

// play a game of 5 rounds 
    // 