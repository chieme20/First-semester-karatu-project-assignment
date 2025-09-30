window.onload = function() {
    let hours = 0;
    let minutes = 0;
    let seconds = 0;
    let interval;
    let lapCount = 0;

    // Get display spans
    const appendHours   = document.querySelector('#hours');
    const appendMinutes = document.querySelector('#minutes');
    const appendSeconds = document.querySelector('#seconds');

    // Get buttons
    const startButton = document.querySelector('#start');
    const stopButton  = document.querySelector('#stop');
    const resetButton = document.querySelector('#reset');
    const lapButton   = document.querySelector('#lap');

    // Laps container
    const lapsContainer = document.querySelector('#laps');

    // Function to update display
    function updateDisplay() {
        appendHours.textContent   = hours.toString().padStart(2, '0');
        appendMinutes.textContent = minutes.toString().padStart(2, '0');
        appendSeconds.textContent = seconds.toString().padStart(2, '0');
    }

    // Timer function
    function startTimer() {
        seconds++;
        if (seconds >= 60) {
            seconds = 0;
            minutes++;
        }
        if (minutes >= 60) {
            minutes = 0;
            hours++;
        }
        updateDisplay();
    }

    // Start button
    startButton.onclick = () => {
        clearInterval(interval);                // prevent multiple timers
        interval = setInterval(startTimer, 1000); // run every second
    };

    // Stop button
    stopButton.onclick = () => {
        clearInterval(interval);
    };

    // Reset button
    resetButton.onclick = () => {
        clearInterval(interval);
        hours = 0;
        minutes = 0;
        seconds = 0;
        lapCount = 0;
        updateDisplay();
        lapsContainer.innerHTML = ""; // clear laps
    };

    // Lap button
    lapButton.onclick = () => {
        lapCount++;
        const lapTime = `${hours.toString().padStart(2, '0')}:` +
                        `${minutes.toString().padStart(2, '0')}:` +
                        `${seconds.toString().padStart(2, '0')}`;
        const lapEntry = document.createElement("p");
        lapEntry.textContent = `Lap ${lapCount}: ${lapTime}`;
        lapsContainer.appendChild(lapEntry);
    };

    // Initialize display
    updateDisplay();
};
