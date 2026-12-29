
const targetDate = new Date("2027-01-01T00:00:00+05:30");

const countdown = document.getElementById("countdown");
const finalCountdown = document.getElementById("finalCountdown");
const message = document.getElementById("message");

let celebrationStarted = false;
let lastSecond = -1;

function fireworks() {
    const area = document.getElementById("fireworks");

    for (let i = 0; i < 35; i++) {
        const spark = document.createElement("div");
        spark.className = "spark";

        spark.style.left = Math.random() * 100 + "vw";
        spark.style.top = Math.random() * 100 + "vh";

        spark.style.setProperty("--x",
            (Math.random() - 0.5) * 350 + "px");

        spark.style.setProperty("--y",
            (Math.random() - 0.5) * 350 + "px");

        spark.style.background =
            ["gold", "#ff00cc", "#00ffff", "white"][
                Math.floor(Math.random() * 4)
            ];

        area.appendChild(spark);

        setTimeout(() => spark.remove(), 1500);
    }
}

function startCelebration() {
    if (celebrationStarted) return;

    celebrationStarted = true;

    countdown.style.display = "none";
    finalCountdown.style.display = "none";
    message.style.display = "block";

    fireworks();

    setInterval(fireworks, 700);
}

function updateCountdown() {
    const now = new Date();
    const difference = targetDate - now;

    if (difference <= 0) {
        startCelebration();
        return;
    }

    const days = Math.floor(difference / 86400000);
    const hours = Math.floor((difference / 3600000) % 24);
    const minutes = Math.floor((difference / 60000) % 60);
    const seconds = Math.floor((difference / 1000) % 60);

    document.getElementById("days").textContent =
        String(days).padStart(2, "0");

    document.getElementById("hours").textContent =
        String(hours).padStart(2, "0");

    document.getElementById("minutes").textContent =
        String(minutes).padStart(2, "0");

    document.getElementById("seconds").textContent =
        String(seconds).padStart(2, "0");

    // Final 5-second countdown
    if (difference <= 6000) {
        countdown.style.display = "none";

        const finalNumber = Math.ceil(difference / 1000);

        finalCountdown.style.display = "block";

        if (finalNumber !== lastSecond) {
            lastSecond = finalNumber;
            finalCountdown.textContent = finalNumber;
        }
    }
}

setInterval(updateCountdown, 100);
updateCountdown();

// Celebration music button
document.getElementById("musicBtn").addEventListener("click", () => {
    const audio = new Audio(
        "https://cdn.pixabay.com/audio/2022/03/15/audio_783322fca8.mp3"
    );

    audio.loop = true;
    audio.play().catch(() => {
        alert("Please click the music button again!");
    });

    document.getElementById("musicBtn").textContent =
        "🎶 Music Playing!";
});

function showSecretMessage() {
    const secret = document.getElementById("secretMessage");

    secret.style.display = "block";

    secret.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

    fireworks();
}

function closeSecretMessage() {
    document.getElementById("secretMessage").style.display = "none";
}

