let shots = 0;

function shoot() {
    shots = shots + 1;
    alert("Shots taken: " + shots);
}

function resetGame() {
    shots = 0;
    alert("Game reset!");
}
