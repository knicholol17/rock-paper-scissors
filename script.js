// computer randomly chooses rock, paper, or scissors
    // randomly generate a number (1, 2, 3)
    let randomNumber = Math.floor(Math.random() * 3) + 1;

// create function getComputerChoice = randomly returns "rock", "paper", or "scissors"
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
    console.log(getComputerChoice(randomNumber));

// create function getHumanChoice = return one of the valid choices depending on what the user inputs
    // prompt user to input rock, paper, or scissors
    let userInput = prompt("Choose rock, paper, or scissors:").toLowerCase();

    // make the input not case sensitive

    // test what the function returns using console.log
    function getHumanChoice(userInput) {
        if (userInput === "rock") {
            return "rock";
        } else if (userInput === "paper") {
            return "paper";
        } else {
            return "scissors";
        }
    }
    console.log(getHumanChoice(userInput));






// create 2 new variables = humanScore & computerScore in the global scope / initialize them w/ the value of 0.
    // keep track of human score vs computer score
    // take computer choice and compare to human input

    // rock beats scissors / paper beats rock / scissors beat paper 

    // track who won 


// create function playRound & define 2 parameters for playRound = humanChoice & computerChoice
    // play a single round and declare a winner
    // 

// play a game of 5 rounds 
    // 