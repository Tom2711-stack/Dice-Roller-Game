function rollDice() {

    const numOfDice = document.getElementById("numOfDice").value;
    const diceResult = document.getElementById("diceResult");
    const diceImgs = document.getElementById("diceImgs");
    const values = [];
    const imgs = [];

    for (let i = 0; i < numOfDice; i++) {
        const value = Math.floor (Math.random() * 6) + 1;
        values.push(value);
        imgs.push(`<img src="dice_imgs/${value}.png">`);
    }

    diceResult.textContent = `dice: ${values.join(', ')}`;
    diceImgs.innerHTML = imgs.join('');
}

