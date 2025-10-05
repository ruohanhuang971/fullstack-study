let cards = [];
let sum = 0;
let message = '';
let hasBlackJack = false;
let isAlive = false;

let player = {
    name: 'Moonknight',
    chips: 145,
};

let messageEl = document.getElementById('message-el');
let sumEl = document.getElementById('sum-el');
let cardsEl = document.getElementById('cards-el');
let playerEl = document.getElementById('player-el');
playerEl.textContent = player.name + ': $' + player.chips;

const startGame = () => {
    let firstCard = getRandomCard();
    let secondCard = getRandomCard();
    cards = [firstCard, secondCard];
    sum = firstCard + secondCard;

    hasBlackJack = false;
    isAlive = true;

    renderGame();
};

const renderGame = () => {
    cardsEl.textContent = 'Cards:';
    cards.map((card) => (cardsEl.textContent += ' ' + card));

    sumEl.textContent = 'Sum: ' + sum;

    if (sum < 21) {
        message = 'Do you want to draw a new card?';
    } else if (sum === 21) {
        message = "Wohoo! You've got Backjack!";
        hasBlackJack = true;
    } else {
        message = "You're out of the game!";
        isAlive = false;
    }

    messageEl.textContent = message;
};

const newCard = () => {
    if (isAlive && !hasBlackJack) {
        let newCard = getRandomCard();
        cards.push(newCard);

        sum += newCard;

        renderGame();
    }
};

function getRandomCard() {
    const rand = Math.floor(Math.random() * 13) + 1;
    if (rand === 1) {
        return 11;
    } else if (rand > 10) {
        return 10;
    } else {
        return rand;
    }
}
