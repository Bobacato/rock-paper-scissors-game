let humanScore = 0
let computerScore = 0
let rounds = 0

function getComputerChoice() {
    number = (Math.floor(Math.random()* 8) + 1)
    thirdOfNUmber = Math.floor(number / 3)
    switch(thirdOfNUmber) {
        case 0:
            return computerChoice = "rock"
        case 1: 
            return computerChoice = "paper"
        case 2:
            return computerChoice = "scissors"
    }
}   
function getHumanChoice() {
    humanChoice = prompt("please choose one, rock, paper or scissors")
    if (humanChoice == "rock" || humanChoice == 'paper' || humanChoice == "scissors" ){
        return humanChoice.toLowerCase
}
    else {
        getHumanChoice()
    }
}

function playRound(humanChoice, computerChoice){
    outcome = ''
    console.log(humanChoice, computerChoice)
    if (humanChoice === computerChoice){
            console.log("its a tie")
    }
    else if (humanChoice == "scissors" && computerChoice == "paper" || 
        humanChoice == "paper" && computerChoice == "rock" ||
        humanChoice == "scissors" && computerChoice == "paper") {
            console.log ("you win, the computer chose" ,computerChoice)
            return humanScore += 1

    }
    else {
        console.log("you loose this round! the, computer chose" , computerChoice)
        return computerScore += 1
    }
}
 
while (rounds != 5) {

    getComputerChoice()
    getHumanChoice()
    
    playRound(humanChoice, computerChoice)
    console.log(`your score is ${humanScore} the computers score is ${computerScore}`)
    rounds += 1}

    if (humanScore > computerScore) {
        console.log("You win!")
    }
    else if (humanScore < computerSore) {
        console.log("you loose")
    }
    else{
        console.log("its a tie!")
    }