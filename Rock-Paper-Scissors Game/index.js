const choices = [`scissors`,`paper`,`rock`];
const playerChoice = document.getElementById(`playerChoice`);
const computerChoice = document.getElementById(`computerChoice`);
const displayResult = document.getElementById(`displayResult`);
const playerScore = document.getElementById(`playerScore`);
const computerScore = document.getElementById(`computerScore`);
let plScore = 0;
let ComScore = 0;

function playGame(playerchoice){
  const computerchoice = choices[Math.floor(Math.random()*3)]
  let result = ``;
  if(playerchoice===computerchoice){
    result = `Its a Tie`
  }
  else{
    switch(playerchoice){
      case `rock`:
        result =  (computerchoice===`scissors`)?`You Win`:`You lose`;
        break;
      case `paper`:
        result =(computerchoice===`rock`)?`You Win`:`You lose`;
        break;
      case `scissors`:
        result =(computerchoice===`paper`)?`You Win`:`You lose`;
        break;
    }    
  }

    playerChoice.textContent = `Player:  ${playerchoice}`

    computerChoice.textContent = `Computer:  ${computerchoice}`

  displayResult.textContent = result

  displayResult.classList.remove(`greenText`,`redText`,`orangeText`)  

  switch(result){
    case `You Win`:
      displayResult.classList.add(`greenText`)
      plScore++;
      playerScore.textContent = plScore;
      break;
    case `You lose`:
      displayResult.classList.add(`redText`)
      ComScore++;
      computerScore.textContent = ComScore;
      break;
    case `Its a Tie`:
      displayResult.classList.add(`orangeText`)
      break;
      
  }

}
