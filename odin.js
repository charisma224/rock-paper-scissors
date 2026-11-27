function getComputerChoice() {
  const randomNumber = Math.random();

  if (randomNumber > 0 && randomNumber < 1/3) {
    return "rock";
  } else if (randomNumber > 1/3 && randomNumber < 2/3) {
    return "paper"
  } else if (randomNumber > 2/3 && randomNumber < 1) {
    return "scissors"
  }
}

function getHumanChoice() {
  return prompt(`Choose between rock, paper and scissors:`)
}

function playGame() {
  let humanScore = 0;
  let computerScore = 0;

  function playRound(humanChoice, computerChoice) {
    normalizedHumanChoice = humanChoice.toLowerCase();

      console.log(`Your choice is ${normalizedHumanChoice}`);
      console.log(`Computer choice is ${computerChoice}`);

  if (normalizedHumanChoice === computerChoice) {
        console.log(`It's a tie! You both chose ${computerChoice}.`);
      } else if (
        (normalizedHumanChoice === "rock" && computerChoice === "scissors") ||
        (normalizedHumanChoice === "paper" && computerChoice === "rock") ||
        (normalizedHumanChoice === "scissors" && computerChoice === "paper")
      ) {
        humanScore++;
        console.log(`You win! ${normalizedHumanChoice} beats ${computerChoice}.`);
      } else {
        computerScore++;
        console.log(`You lose! ${computerChoice} beats ${normalizedHumanChoice}.`);
      }
      console.log(`Your score is: ${humanScore}`);
      console.log(`Computer score is: ${computerScore}`);
    }



  playRound(getHumanChoice(), getComputerChoice());
  playRound(getHumanChoice(), getComputerChoice());
  playRound(getHumanChoice(), getComputerChoice());
  playRound(getHumanChoice(), getComputerChoice());
  playRound(getHumanChoice(), getComputerChoice());

  console.log('----- Final Score -----');
  console.log(`Human: ${humanScore} | Computer: ${computerScore}`);

  if (humanScore > computerScore) {
    console.log('Congratulations! You won the game!')
  } else if (computerScore > humanScore) {
    console.log('Game over! The computer won the game!');
  } else {
    console.log('The game ended in a tie!')
  }
}
playGame();
