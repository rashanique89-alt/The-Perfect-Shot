let shots = 0;

function shoot() {
    let angle = Number(document.getElementById("angle").value);
    let power = Number(document.getElementById("power").value);

    shots = shots + 1;

    alert("Shots taken: " + shots +
          "\nShooting angle: " + angle + " degrees" +
          "\nShooting power: " + power + "%");
}

function resetGame() {
    shots = 0;
    alert("Game reset!");
}
