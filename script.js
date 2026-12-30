let shots = 0;
let baskets = 0;

function shoot() {
    let angle = Number(document.getElementById("angle").value);
    let power = Number(document.getElementById("power").value);

    shots = shots + 1;

    if (angle >= 40 && angle <= 60 && power >= 65 && power <= 85) {
        baskets = baskets + 1;
        updateScoreboard();
        alert("Basket! Great shot!");
    } else {
        updateScoreboard();
        alert("Missed shot! Try again!");
    }
}

function updateScoreboard() {
    let percentage = shots === 0 ? 0 : Math.round((baskets / shots) * 100);

    document.getElementById("attempts").textContent = shots;
    document.getElementById("made").textContent = baskets;
    document.getElementById("accuracy").textContent = percentage;
}

function resetGame() {
    shots = 0;
    baskets = 0;
    updateScoreboard();
    alert("Game reset!");
}
