   let randomNumber, attempts, maxAttempts;

    function startGame() {
      const level = document.getElementById("level").value;
      if (level === "easy") {
        randomNumber = Math.floor(Math.random() * 10) + 1;
        maxAttempts = 5;
      } else if (level === "medium") {
        randomNumber = Math.floor(Math.random() * 50) + 1;
        maxAttempts = 7;
      } else {
        randomNumber = Math.floor(Math.random() * 100) + 1;
        maxAttempts = 10;
      }

      attempts = 0;
      document.getElementById("gameArea").style.display = "block";
      document.getElementById("info").textContent = `Game started! Guess the number. You have ${maxAttempts} attempts.`;
      document.getElementById("message").textContent = "";
      document.getElementById("attemptsLeft").textContent = `Attempts left: ${maxAttempts}`;
    }

    function checkGuess() {
      const guess = parseInt(document.getElementById("guessInput").value);
      attempts++;

      if (guess === randomNumber) {
        document.getElementById("message").textContent = "Correct! You won!";
        document.getElementById("message").style.color = "green";
        document.getElementById("attemptsLeft").textContent = "";
      } else if (attempts >= maxAttempts) {
        document.getElementById("message").textContent = ` Game Over! The number was ${randomNumber}.`;
        document.getElementById("message").style.color = "red";
        document.getElementById("attemptsLeft").textContent = "";
      } else if (guess < randomNumber) {
        document.getElementById("message").textContent = "Too low!";
        document.getElementById("message").style.color = "orange";
        document.getElementById("attemptsLeft").textContent = `Attempts left: ${maxAttempts - attempts}`;
      } else {
        document.getElementById("message").textContent = "Too high!";
        document.getElementById("message").style.color = "orange";
        document.getElementById("attemptsLeft").textContent = `Attempts left: ${maxAttempts - attempts}`;
      }
    }