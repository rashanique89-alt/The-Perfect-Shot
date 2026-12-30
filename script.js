let shots = 0;
let baskets = 0;
let shooting = false;

async function shoot() {
    if (shooting) return;
    shooting = true;

    let angle = Number(document.getElementById("angle").value);
    let power = Number(document.getElementById("power").value);
    let ball = document.getElementById("ball");

    let madeShot = angle >= 40 && angle <= 60 && power >= 65 && power <= 85;

    let path;

    if (madeShot) {
        path = [
            { bottom: "8%", left: "50%" },
            { bottom: "70%", left: "50%", transform: "translateX(-50%) scale(0.6)" },
            { bottom: "52%", left: "50%", transform: "translateX(-50%) scale(0.4)" },
            { bottom: "35%", left: "50%", transform: "translateX(-50%) scale(0.4)" }
        ];
    } else {
        path = [
            { bottom: "8%", left: "50%" },
            { bottom: "60%", left: "70%", transform: "translateX(-50%) scale(0.6)" },
            { bottom: "5%", left: "80%", transform: "translateX(-50%) scale(0.6)" }
        ];
    }

    await ball.animate(path, { duration: 1400 }).finished;

    shots = shots + 1;

    if (madeShot) {
        baskets = baskets + 1;
        updateScoreboard();
        alert("Basket! Great shot!");
    } else {
        updateScoreboard();
        alert("Missed shot! Try again!");
    }

    shooting = false;
}

function updateScoreboard() {
    let percentage = shots === 0 ? 0 : Math.round((baskets / shots) * 100);
    document.getElementById("attempts").textContent = shots;
    document.getElementById("made").textContent = baskets;
    document.getElementById("accuracy").textContent = percentage;
}

function resetGame() {
    if (shooting) return;
    shots = 0;
    baskets = 0;
    updateScoreboard();
    alert("Game reset!");
}
