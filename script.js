let secret = Math.floor(Math.random() * 30) + 1;
let count = 0;
const maxAttempts = 10;

let messageEl, countEl, inputEl;

// Start the game from welcome screen
function startGame() {
  window.location.href = 'play.html';
}

// Game logic for play.html
function initGame() {
  messageEl = document.getElementById('message');
  countEl = document.getElementById('count');
  inputEl = document.getElementById('guessInput');

  secret = Math.floor(Math.random() * 30) + 1;
  count = 0;
  countEl.textContent = '0';

  if (messageEl) messageEl.innerHTML = '';
  if (inputEl) inputEl.focus();
}

function makeGuess() {
  if (!inputEl || !messageEl) return;

  const guess = parseInt(inputEl.value);

  if (isNaN(guess) || guess < 1 || guess > 30) {
    messageEl.innerHTML = `<span style="color: #ff6666;">Please enter a number between 1 and 30 😊</span>`;
    return;
  }

  count++;
  countEl.textContent = count;

  if (guess === secret) {
    messageEl.innerHTML = `🎉 Perfect! You guessed it in <strong>${count}</strong> attempt${count > 1 ? 's' : ''}!`;
    messageEl.style.color = '#00cc66';
    disableInput();
  } 
  else {
    // Playful messages instead of High/Low
    const playfulMessages = [
    "Wueh! Hiyo siyo bana 😆",
    "Eeh mzee, umepotea njia 😂",
    "Aiii! Hapo umeanguka vibaya 🤣",
    "Karibu kiasi... lakini bado umeenda nje 😅",
    "We mzee, unaguess ama unarusha number tu? 😂",
    "Bado bana! Endelea kusaka 🔍",
    "Ati hiyo ndio guess yako? Jaribu tena msee 😆",
    "Wacha mchezo sasa, guess vizuri 😂",
  ];

    
    const randomMessage = playfulMessages[Math.floor(Math.random() * playfulMessages.length)];
    messageEl.innerHTML = randomMessage;
    messageEl.style.color = '#ffaa00';
  }

  if (count >= maxAttempts && guess !== secret) {
    messageEl.innerHTML = `Wachia hapo usinikasirishe😂<br> Number ni <strong>${secret}</strong>`;
    messageEl.style.color = '#ff4444';
    disableInput();
  }

  inputEl.value = '';
  inputEl.focus();
}

function disableInput() {
  inputEl.disabled = true;
}

function resetGame() {
  secret = Math.floor(Math.random() * 30) + 1;
  count = 0;
  countEl.textContent = '0';
  messageEl.innerHTML = '';
  messageEl.style.color = '#3c2f1e';
  inputEl.disabled = false;
  inputEl.value = '';
  inputEl.focus();
}

// Enter key support
function setupEnterKey() {
  if (inputEl) {
    inputEl.addEventListener('keypress', function(e) {
      if (e.key === 'Enter') makeGuess();
    });
  }
}

window.onload = function() {
  if (window.location.pathname.includes('play.html')) {
    initGame();
    setupEnterKey();
  }
};