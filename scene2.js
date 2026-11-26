const canvas = document.getElementById("rainCanvas");
const ctx = canvas.getContext("2d");

const envelope = document.getElementById("envelope");
const openButton = document.getElementById("openLetter");
const continueButton = document.getElementById("continueButton");
const scene = document.getElementById("scene");

let rain = [];
let isOpen = false;
let isLeaving = false;

function resizeCanvas() {

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.floor(window.innerWidth * dpr);
    canvas.height = Math.floor(window.innerHeight * dpr);

    canvas.style.width = window.innerWidth + "px";
    canvas.style.height = window.innerHeight + "px";

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    createRain();
}

function createRain() {

    rain = [];

    const count = Math.min(
        700,
        Math.floor(window.innerWidth * 0.65)
    );

    for (let i = 0; i < count; i++) {

        rain.push({
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            length: Math.random() * 17 + 9,
            speed: Math.random() * 5 + 4,
            opacity: Math.random() * 0.35 + 0.25,
            width: Math.random() * 0.5 + 0.5
        });

    }
}

function drawRain() {

    ctx.clearRect(
        0,
        0,
        window.innerWidth,
        window.innerHeight
    );

    rain.forEach(drop => {

        ctx.beginPath();

        ctx.strokeStyle =
            `rgba(200, 225, 240, ${drop.opacity})`;

        ctx.lineWidth = drop.width;

        ctx.moveTo(drop.x, drop.y);

        ctx.lineTo(
            drop.x - 1.5,
            drop.y + drop.length
        );

        ctx.stroke();

        drop.y += drop.speed;
        drop.x -= 0.8;

        if (drop.y > window.innerHeight) {
            drop.y = -drop.length;
            drop.x = Math.random() * window.innerWidth;
        }

        if (drop.x < -10) {
            drop.x = window.innerWidth + 10;
        }

    });

    requestAnimationFrame(drawRain);
}

window.addEventListener("resize", resizeCanvas);

resizeCanvas();
drawRain();

/* OPEN THE LETTER */

openButton.addEventListener("click", () => {

    if (isOpen || isLeaving) return;

    isOpen = true;

    envelope.classList.add("open");

    openButton.disabled = true;
    openButton.textContent = "The letter is yours";

    setTimeout(() => {

        continueButton.classList.add("visible");

    }, 1100);

});

/* CONTINUE TO SCENE 3 */

continueButton.addEventListener("click", () => {

    if (isLeaving) return;

    isLeaving = true;

    scene.classList.add("leaving");

    setTimeout(() => {

        window.location.href = "scene3.html";

    }, 1000);

});