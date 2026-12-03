
  let humanScore = 0;
  let computerScore = 0;

function playGame(playerChoice) {
  if (humanScore === 5 || computerScore === 5) return;

  const randomNumber = Math.random();
  let computerChoice;
  let result;


  if (randomNumber >= 0 && randomNumber < 1/3) {
    computerChoice = 'rock';
  } else if (randomNumber >= 1/3 && randomNumber < 2/3) {
    computerChoice = 'paper';
  } else if (randomNumber >= 2/3 && randomNumber < 1) {
    computerChoice = 'scissors';
  }
  
  if (playerChoice === computerChoice) {
    result = 'It is a tie!';
  } else if (playerChoice === 'rock') {
    if (computerChoice === 'scissors') {
      result = 'You win!';
    } else {
      result = 'You lose!';
    }
  } else if (playerChoice === 'paper') {
    if (computerChoice === 'rock') {
      result = 'You win!';
    } else {
      result = 'You lose!';
    }
  } else if (playerChoice === 'scissors') {
    if (computerChoice === 'paper') {
      result = 'You win!';
    } else {
      result = 'You lose!';
    }
  }

  document.querySelector('.playerDisplay').innerHTML = `You chose ${playerChoice}`;
  document.querySelector('.computerDisplay').innerHTML = `Computer chose ${computerChoice}`;
  document.querySelector('.resultDisplay').innerHTML = result;


if (result === 'You win!') {
   humanScore++;
   document.querySelector('.humanScores').innerHTML = `Player: ${humanScore}`;
} else if (result === 'You lose!') {
   computerScore++;
   document.querySelector('.computerScores').innerHTML = `Computer: ${computerScore}`;
}

if (humanScore === 5 || computerScore === 5) {
    document.querySelector('.winnerMessage').innerHTML =
      humanScore === 5
        ? 'Game Over! You won the game!'
        : 'Game Over! The computer won the game!';
  }

}

function resetGame() {
  humanScore = 0;
  computerScore = 0;
  document.querySelector('.humanScores').innerHTML = `Player: ${humanScore}`;
  document.querySelector('.computerScores').innerHTML = `Computer: ${computerScore}`;
  document.querySelector('.winnerMessage').innerHTML = '';
    document.querySelector('.playerDisplay').innerHTML = '';
  document.querySelector('.computerDisplay').innerHTML = '';
  document.querySelector('.resultDisplay').innerHTML = '';
}

document.querySelector('.js-rock').addEventListener('click', () => {
  playGame('rock');
})

document.querySelector('.js-paper').addEventListener('click', () => {
  playGame('paper');
})

document.querySelector('.js-scissors').addEventListener('click', () => {
  playGame('scissors');
})

document.querySelector('.replayGame').addEventListener('click', () => {
  resetGame();
})