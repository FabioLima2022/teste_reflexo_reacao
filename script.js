
const circle = document.getElementById("circle");
const statusText = document.getElementById("status");
const startBtn = document.getElementById("startBtn");
const canvas = document.getElementById("chart");
const ctx = canvas.getContext("2d");

let attempts = [];
let startTime = 0;
let currentTry = 0;
let timeoutId;

function randomDelay() {
    return Math.random() * 4000 + 1000; // 1 a 5 segundos
}

function startTest() {
    if (currentTry >= 5) return;

    circle.className = "circle red";
    circle.textContent = "Aguarde...";

    timeoutId = setTimeout(() => {
        circle.className = "circle green";
        circle.textContent = "CLIQUE!";
        startTime = performance.now();
    }, randomDelay());
}

circle.addEventListener("click", () => {
    if (!circle.classList.contains("green")) return;

    const reactionTime = Math.round(performance.now() - startTime);
    attempts.push(reactionTime);
    currentTry++;

    statusText.textContent = currentTry + " / 5";

    circle.className = "circle red";
    circle.textContent = reactionTime + " ms";

    saveResults();

    if (currentTry < 5) {
        setTimeout(startTest, 1000);
    } else {
        drawChart();
    }
});

function drawChart() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.beginPath();
    ctx.moveTo(0, canvas.height);

    attempts.forEach((time, index) => {
        const x = (index + 1) * (canvas.width / 6);
        const y = canvas.height - time;
        ctx.lineTo(x, y);
        ctx.arc(x, y, 3, 0, Math.PI * 2);
    });

    ctx.strokeStyle = "#000";
    ctx.stroke();
}

function saveResults() {
    const user = localStorage.getItem("username") || "default";
    localStorage.setItem("results_" + user, JSON.stringify(attempts));
}

document.getElementById("saveProfile").onclick = () => {
    const name = document.getElementById("username").value;
    if (name) {
        localStorage.setItem("username", name);
        alert("Perfil salvo!");
    }
};

document.getElementById("clearData").onclick = () => {
    localStorage.clear();
    location.reload();
};

startBtn.onclick = () => {
    attempts = [];
    currentTry = 0;
    statusText.textContent = "0 / 5";
    startTest();
};
