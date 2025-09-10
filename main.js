let humanScore = 0
let computerScore = 0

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
    humanChoice="rock"
    computerChoice='rock'
    console.log(humanChoice, computerChoice)
    if (humanChoice === computerChouce){
            console.log("its a tie")
    }else {
        
    }
}


getComputerChoice()
getHumanChoice()
playRound()