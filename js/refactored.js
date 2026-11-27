const WORD_TO_NUMBER = {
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

const SLOTS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// 1. Converts user input ("5", " five ", "10") into a valid number (1-10) or null
const parseGuess = (rawInput) => {
  const cleaned = rawInput.trim().toLowerCase();
  const parsed = WORD_TO_NUMBER[cleaned] ?? Number(cleaned);
  return SLOTS.includes(parsed) ? parsed : null;
};

// 2. Returns a shuffled copy of the 1-10 array using Fisher-Yates
const getShuffledSlots = () => {
  const copy = [...SLOTS];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
};

// 3. Evaluates the guess against the shuffled slots and returns the message
const getRoundResult = (guess, [prize10k, prize100k, prize1M]) => {
  if (guess === prize10k)
    return `Congratulations! Number ${guess} won Ksh. 10,000!`;
  if (guess === prize100k)
    return `Congratulations! Number ${guess} won Ksh. 100,000!`;
  if (guess === prize1M) return `Jackpot! Number ${guess} won Ksh. 1,000,000!`;

  return (
    `Sorry, number ${guess} did not match.\n` +
    `Winning numbers were: ${prize10k} (10k), ${prize100k} (100k), ${prize1M} (1M).\n` +
    `Better luck next time!`
  );
};

// Main Game Flow
const initGame = () => {
  if (!confirm("Shall we play the Prize Winning Game?")) {
    alert("Ok, maybe next time.");
    return;
  }

  while (true) {
    const rawInput = prompt(
      "Enter a lucky number between 1 and 10 (e.g., 5 or five):",
    );

    if (rawInput === null) {
      alert("Guess you changed your mind, maybe next time.");
      break;
    }

    const guess = parseGuess(rawInput);

    if (guess === null) {
      alert("Invalid input. Please enter a number between 1 and 10.");
      continue;
    }

    const shuffledSlots = getShuffledSlots();
    alert(getRoundResult(guess, shuffledSlots));

    if (!confirm("Play again?")) {
      alert("Thanks for playing!");
      break;
    }
  }
};

initGame();
