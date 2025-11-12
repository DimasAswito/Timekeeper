document.addEventListener('DOMContentLoaded', () => {
    const inputScreen = document.getElementById('input-screen');
    const timerScreen = document.getElementById('timer-screen');
    const timeDisplay = document.getElementById('time-display');
    const startBtn = document.getElementById('start-btn');
    const pauseBtn = document.getElementById('pause-btn');
    const resetBtn = document.getElementById('reset-btn');
    const minutesInput = document.getElementById('minutes');
    const secondsInput = document.getElementById('seconds');

    let timer;
    let totalSeconds = 0;
    let isRunning = false;
    let remainingSeconds = 0;
    const fullscreenBtn = document.getElementById('fullscreen-btn');
    const controlButtons = document.getElementById('control-buttons');

    startBtn.addEventListener('click', startTimer);
    pauseBtn.addEventListener('click', togglePause);
    resetBtn.addEventListener('click', resetTimer);
    fullscreenBtn.addEventListener('click', toggleFullscreen);

    function toggleFullscreen() {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen();
            controlButtons.classList.add('hidden');
        } else {
            if (document.exitFullscreen) {
                document.exitFullscreen();
                controlButtons.classList.remove('hidden');
            }
        }
    }

    document.addEventListener('fullscreenchange', () => {
        if (!document.fullscreenElement) {
            controlButtons.classList.remove('hidden');
        }
    });
function startTimer() {
        const minutes = parseInt(minutesInput.value) || 0;
        const seconds = parseInt(secondsInput.value) || 0;
        
        if (minutes === 0 && seconds === 0) {
            alert('Please set a valid time');
            return;
        }

        totalSeconds = minutes * 60 + seconds;
        remainingSeconds = totalSeconds;
        
        inputScreen.classList.add('hidden');
        timerScreen.classList.remove('hidden');
        
        updateDisplay();
        startCountdown();
    }

    function startCountdown() {
        if (timer) clearInterval(timer);
        isRunning = true;
        
        timer = setInterval(() => {
            if (remainingSeconds > 0) {
                remainingSeconds--;
                updateDisplay();
            } else {
                timerComplete();
            }
        }, 1000);
    }

    function togglePause() {
        if (isRunning) {
            clearInterval(timer);
            isRunning = false;
            pauseBtn.innerHTML = '<i data-feather="play" class="mr-2"></i> Resume';
            feather.replace();
        } else {
            startCountdown();
            pauseBtn.innerHTML = '<i data-feather="pause" class="mr-2"></i> Pause';
            feather.replace();
        }
    }

    function resetTimer() {
        clearInterval(timer);
        inputScreen.classList.remove('hidden');
        timerScreen.classList.add('hidden');
        isRunning = false;
        minutesInput.value = '0';
        secondsInput.value = '0';
    }

    function timerComplete() {
        clearInterval(timer);
        timeDisplay.textContent = '00:00';
        
        // Add completion effect
        timeDisplay.classList.add('animate-pulse');
        setTimeout(() => {
            timeDisplay.classList.remove('animate-pulse');
        }, 3000);
    }

    function updateDisplay() {
        const minutes = Math.floor(remainingSeconds / 60);
        const seconds = remainingSeconds % 60;
        
        timeDisplay.textContent = 
            `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }
});