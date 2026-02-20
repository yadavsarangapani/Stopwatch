let startTime = 0;
let elapsedTime = 0;
let animationFrame;
let running = false;

let lapTimes = [];
let lastLapTime = 0;

const mainTime = document.getElementById("mainTime");
const subTime = document.getElementById("subTime");
const startBtn = document.getElementById("startBtn");
const lapBtn = document.getElementById("lapBtn");
const resetBtn = document.getElementById("resetBtn");
const lapList = document.getElementById("lapList");

function format(time) {
    let m = Math.floor(time / 60000);
    let s = Math.floor((time % 60000) / 1000);
    let ms = Math.floor((time % 1000) / 10);

    return (
        (m < 10 ? "0" + m : m) + ":" +
        (s < 10 ? "0" + s : s) + "." +
        (ms < 10 ? "0" + ms : ms)
    );
}

function updateTimer() {
    elapsedTime = Date.now() - startTime;
    mainTime.textContent = format(elapsedTime);

    let currentSplit = elapsedTime - lastLapTime;
    subTime.textContent = format(currentSplit);

    animationFrame = requestAnimationFrame(updateTimer);
}

startBtn.onclick = function () {
    if (!running) {
        startTime = Date.now() - elapsedTime;
        animationFrame = requestAnimationFrame(updateTimer);

        startBtn.textContent = "Pause";
        startBtn.classList.remove("start-btn");
        startBtn.classList.add("stop-btn");

        running = true;
    } else {
        cancelAnimationFrame(animationFrame);

        // Pause animation effect
        mainTime.classList.add("pause-effect");
        subTime.classList.add("pause-effect");

        setTimeout(() => {
            mainTime.classList.remove("pause-effect");
            subTime.classList.remove("pause-effect");
        }, 300);

        startBtn.textContent = "Start";
        startBtn.classList.remove("stop-btn");
        startBtn.classList.add("start-btn");

        running = false;
    }
};

lapBtn.onclick = function () {
    if (!running) return;

    let lapTime = elapsedTime - lastLapTime;
    lastLapTime = elapsedTime;

    lapTimes.push(lapTime);

    let row = document.createElement("div");
    row.className = "lap-row";

    row.innerHTML = `
        <span>${lapTimes.length.toString().padStart(2, '0')}</span>
        <span>${format(lapTime)}</span>
        <span>${format(elapsedTime)}</span>
    `;

    lapList.prepend(row);

    highlight();
};

resetBtn.onclick = function () {
    cancelAnimationFrame(animationFrame);

    elapsedTime = 0;
    lastLapTime = 0;
    lapTimes = [];
    running = false;

    mainTime.textContent = "00:00.00";
    subTime.textContent = "00:00.00";
    lapList.innerHTML = "";

    startBtn.textContent = "Start";
    startBtn.classList.remove("stop-btn");
    startBtn.classList.add("start-btn");
};

function highlight() {
    if (lapTimes.length < 2) return;

    let fastest = Math.min(...lapTimes);
    let slowest = Math.max(...lapTimes);

    let rows = document.querySelectorAll(".lap-row");

    rows.forEach((row, index) => {
        row.classList.remove("fastest", "slowest");

        let actualIndex = lapTimes.length - 1 - index;
        let value = lapTimes[actualIndex];

        if (value === fastest) row.classList.add("fastest");
        if (value === slowest) row.classList.add("slowest");
    });
}
