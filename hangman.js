let word = "";
let displayArry = [];
let lives = 6;
const bodyParts = ['head', 'torso', 'left-arm', 'right-arm', 'left-leg', 'right-leg'];

const setupSection = document.getElementById('setup-section');
const gameArea = document.getElementById('game-area');
const endScreen = document.getElementById('end-screen');
const quitScreen = document.getElementById('quit-screen');

const secretInput = document.getElementById('secret-word-input');
const startButton = document.getElementById('start-button');
const guessInput = document.getElementById('guess-input');
const guessButton = document.getElementById('guess-button');
const restartButton = document.getElementById('restart-button');
const quitButton = document.getElementById('quit-button');

const wordDisplay = document.getElementById('word-display');
const livesDisplay = document.getElementById('lives-display');
const endMessage = document.getElementById('end-message');
const revealWord = document.getElementById('reveal-word');


function showEndScreen(isWin) {
    gameArea.style.display = 'none';
    endScreen.style.display = 'block';

    if (isWin) {
        endMessage.innerText = "victory";
        endMessage.style.color = "#2d5a27";
        revealWord.innerText = "You have conquered the riddle.";
    } else {
        endMessage.innerText = "failed";
        endMessage.style.color = "#7b0000";
        revealWord.innerText = "The secret scroll read: " + word;
    }
}

startButton.addEventListener('click', function () {

    const enteredWord = secretInput.value.trim().toLowerCase();
    if (enteredWord.length < 2 || !/^[a-zA-Z\s]+$/.test(enteredWord)) {
        alert("Speak a valid word, traveler! (Letters and spaces only)");
        return;
    }

    word = enteredWord;
    lives = 6;
    displayArry = [];
    for (let i = 0; i < word.length; i++) {
        if (word[i] === " ") {
            displayArry.push("-");
        } else {
            displayArry.push("_");
        }
    }

    setupSection.style.display = 'none';
    gameArea.style.display = 'block';
    wordDisplay.innerText = displayArry.join(' ');
    livesDisplay.innerText = 'lives: ' + lives;
});

guessButton.addEventListener('click', function () {
    let currentGuess = guessInput.value.trim().toLowerCase();
    guessInput.value = '';

    if (currentGuess.length !== 1) return;

    if (word.includes(currentGuess)) {
        for (let i = 0; i < word.length; i++) {
            if (word[i] === currentGuess) {
                displayArry[i] = currentGuess;
            }
        }
    } else {
        lives--;
        livesDisplay.innerText = 'lives: ' + lives;

        let index = (6 - lives) - 1;
        if (bodyParts[index]) {
            document.getElementById(bodyParts[index]).style.display = 'block';
        }

        if (lives === 0) {
            showEndScreen(false);
            return;
        }
    }

    wordDisplay.innerText = displayArry.join(' ');
    if (displayArry.length > 0 && !displayArry.includes("_")) {
        showEndScreen(true);
    }
});

restartButton.addEventListener('click', function () {
    lives = 6;
    displayArry = [];
    word = "";
    secretInput.value = "";
    guessInput.value = "";
    bodyParts.forEach(part => {
        document.getElementById(part).style.display = 'none';
    });
    endScreen.style.display = 'none';
    setupSection.style.display = 'block';
});

quitButton.addEventListener('click', function () {
    endScreen.style.display = 'none';
    quitScreen.style.display = 'block';
});