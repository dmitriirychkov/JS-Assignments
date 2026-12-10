function playGame(playerChoice) {
    // Три варианта выбора лежат в массиве
    const choices = ["rock", "paper", "scissors"];

    // Компьютер выбирает случайный индекс: 0, 1 или 2
    const randomIndex = Math.floor(Math.random() * choices.length);
    const computerChoice = choices[randomIndex];

    console.log(`Ты выбрал: ${playerChoice}`);
    console.log(`Компьютер выбрал: ${computerChoice}`);

    // Сравниваем выборы
    if (playerChoice === computerChoice) {
        console.log("Ничья");
    } else if (
        (playerChoice === "rock" && computerChoice === "scissors") ||
        (playerChoice === "scissors" && computerChoice === "paper") ||
        (playerChoice === "paper" && computerChoice === "rock")
    ) {
        console.log("Ты выиграл");
    } else {
        console.log("Ты проиграл");
    }
}

playGame("rock");
playGame("paper");
playGame("scissors");