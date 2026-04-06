// ===== HISTORY API =====
const backBtn = document.getElementById("backBtn");
const forwardBtn = document.getElementById("forwardBtn");

backBtn.onclick = () => history.back();
forwardBtn.onclick = () => history.forward();

// ===== WEB WORKER =====
const worker = new Worker("worker.js");

// ===== TEXT ANALYZER =====
const analyzeBtn = document.getElementById("analyzeBtn");
const textInput = document.getElementById("textInput");

analyzeBtn.onclick = () => {
    history.pushState({ page: "analyze" }, "");
    worker.postMessage({ type: "analyze", text: textInput.value });
};

// ===== BACKGROUND CALC =====
const calcBtn = document.getElementById("calcBtn");
const status = document.getElementById("workerStatus");

calcBtn.onclick = () => {
    status.textContent = "Вычисление...";
    history.pushState({ page: "calc" }, "");
    worker.postMessage({ type: "calc", count: 5_000_000 });
};

worker.onmessage = (e) => {
    const data = e.data;

    if (data.type === "analyze") {
        c1.textContent = data.charsWithSpaces;
        c2.textContent = data.charsWithoutSpaces;
        c3.textContent = data.words;
        c4.textContent = data.sentences;
        c5.textContent = data.mostCommonWord;
        c6.textContent = data.avgWordLength;
    }

    if (data.type === "calc") {
        status.textContent = "Вычисление завершено: " + data.result;
    }
};

// ===== CANVAS + ANIMATION =====
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

let x = 20;
let speed = 2;
let animationId = null;

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.beginPath();
    ctx.arc(x, 75, 15, 0, Math.PI * 2);
    ctx.fill();

    x += speed;
    if (x > canvas.width || x < 0) speed *= -1;

    animationId = requestAnimationFrame(animate);
}

document.getElementById("startAnim").onclick = () => {
    history.pushState({ page: "animation" }, "");
    if (!animationId) animate();
};

document.getElementById("stopAnim").onclick = () => {
    cancelAnimationFrame(animationId);
    animationId = null;
};
