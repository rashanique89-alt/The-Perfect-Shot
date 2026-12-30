let shots = 0;

function shoot() {
    let angle = Number(document.getElementById("angle").value);
    let power = Number(document.getElementById("power").value);

    shots = shots + 1;

    if (angle >= 40 && angle <= 60 && power >= 65 && power <= 85) {
        alert("Basket! Great shot!");
    } else {
        alert("Missed shot! Try again!");
    }
}

function resetGame() {
    shots = 0;
    alert("Game reset!");
}
