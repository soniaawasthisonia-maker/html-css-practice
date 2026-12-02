let dice1 = document.querySelector("#dice1");
let dice2 = document.querySelector("#dice2");
let button = document.querySelector("#throwButton");
let result = document.querySelector("#result");


let diceImages = [
    "dice-six-faces-one.png",
    "dice-six-faces-two.png",
    "dice-six-faces-three.png",
    "dice-six-faces-four.png",
    "dice-six-faces-five.png",
    "dice-six-faces-six.png"
];

button.addEventListener("click", function () {

    
    let player1 = Math.floor(Math.random() * 6) + 1;
    let player2 = Math.floor(Math.random() * 6) + 1;

    
    dice1.src = diceImages[player1 - 1];
    dice2.src = diceImages[player2 - 1];

  
    if (player1 > player2) {
        result.textContent = "🏆 Player 1 Wins!";
    } else if (player2 > player1) {
        result.textContent = "🏆 Player 2 Wins!";
    } else {
        result.textContent = "🤝 It's a Draw!";
    }

});
