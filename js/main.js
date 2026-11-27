const playLottery = confirm("Shall we play random number game?");

const wordToNumber = {
  one: 1,
  two: 2,
  three: 3,
  four: 4,
  five: 5,
  six: 6,
  seven: 7,
  eight: 8,
  nine: 9,
  ten: 10,
};

const slots = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

if (playLottery) {
  while (true) {
    const randomNumber = prompt(
      "Enter a random number between 1 and 10 (e.g., 5 or five).",
    );

    if (randomNumber === null) {
      alert("Guess you changed your mind, maybe next time.");
      break;
    }

    const cleanedInput = randomNumber.trim().toLowerCase();

    // Check the dictionary first; if not found, convert the string to a number
    const guess = wordToNumber[cleanedInput] ?? Number(cleanedInput);

    if (slots.includes(guess)) {
      // Shuffle the array randomly (Fisher-Yates Shuffle)
      for (let i = slots.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [slots[i], slots[j]] = [slots[j], slots[i]];
      }

      const result =
        guess === slots[0]
          ? "You have won Ksh. 10,000"
          : guess === slots[1]
            ? "You have won Ksh. 100,000"
            : guess === slots[2]
              ? "You have won Ksh. 1,000,000"
              : `You selected ${guess} which did not match.\nWinning numbers were: ${slots[0]} (10k), ${slots[1]} (100k), ${slots[2]} (1M).\nBetter luck next time!`;

      alert(result);

      if (!confirm("Play again?")) {
        alert("Thanks for playing.");
        break;
      }
    } else {
      alert("You did not enter a number between 1 and 10");
    }
  }
} else {
  alert("Ok, maybe next time.");
}
