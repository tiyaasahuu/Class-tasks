const timerDisplay = document.getElementById('timer');
const messageDisplay = document.getElementById('message');

let count = 10;

const timerInterval = setInterval(() => {
    timerDisplay.textContent = count;

    if (count === 0) {
        clearInterval(timerInterval);
        messageDisplay.textContent = 'Time Up!';
    } else {
        count--;
    }
}, 1000);