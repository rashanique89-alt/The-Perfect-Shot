let shots = 0;
let baskets = 0;
let shooting = false;

async function shoot() {
    if (shooting) return;
    shooting = true;

    let angle = Number(document.getElementById("angle").value);
    let power = Number(document.getElementById("power").value);

    let ball = document.getElementById("ball");

    await ball.animate([
        { bottom: "8%" },
        { bottom: "65%" },
        { bottom: "50%" }
    ], {
        duration: 1000
    }).finished;

    shots = shots + 1;

    if (angle >= 40 && angle <= 60 && power >= 65 && power <= 85) {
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
