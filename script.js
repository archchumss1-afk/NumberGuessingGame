let randomNumber = Math.floor(Math.random() * 100) + 1;
let attempts = 0;

function checkGuess() {
  const userGuess = Number(document.getElementById("guessInput").value);
  attempts++;

  if (!userGuess) {
    document.getElementById("message").innerText = "Please enter a number!";
    return;
  }

  if (userGuess > randomNumber) {
    document.getElementById("message").innerText = "📈 Too high!";
  } else if (userGuess < randomNumber) {
    document.getElementById("message").innerText = "📉 Too low!";
  } else {
    document.getElementById("message").innerText = "🎉 Correct! You guessed it!";
  }

  document.getElementById("attempts").innerText =
    "Attempts: " + attempts;
}

function resetGame() {
  randomNumber = Math.floor(Math.random() * 100) + 1;
  attempts = 0;
  document.getElementById("message").innerText = "";
  document.getElementById("attempts").innerText = "";
  document.getElementById("guessInput").value = "";
}
