
console.log("Future Teller is working!");
let allCards = [];

// Učitavanje karata iz JSON datoteke
fetch("cards.json")
    .then(response => response.json())
    .then(cards => {
        allCards = cards;
        console.log("Cards loaded:", allCards);
    })
    .catch(error => {
        console.error("Could not load cards:", error);
    });

// Miješanje karata
function shuffleCards(cards) {
    for (let i = cards.length - 1; i > 0; i--) {
        let j = Math.floor(Math.random() * (i + 1)); 

        let temp = cards[i];
        cards[i] = cards[j];
        cards[j] = temp;
    }

    return cards;
}

// Izvlačenje i prikaz karata

function drawCards(numberOfCards) {
    if (allCards.length < numberOfCards) {
        console.log("Not enough cards in the deck!");
        return;
    }

    const shuffledCards = shuffleCards([...allCards]);
    const selectedCards = shuffledCards.slice(0, numberOfCards);

    console.log("Your selected cards:", selectedCards);

    const cardArea = document.querySelector(".card-area");
    cardArea.innerHTML = "";

    const cardResult = document.querySelector(".reading-result");
    cardResult.innerHTML = "";

    const questionInput = document.getElementById("user-question");

if (questionInput.value.trim() !== "") {
    const questionOutput = document.createElement("h3");
    questionOutput.textContent = questionInput.value;

    const questionBlock = document.createElement("div");
    questionBlock.classList.add("question-result");
    questionBlock.appendChild(questionOutput);

    cardResult.appendChild(questionBlock);
}
    
    
    //Reading
    selectedCards.forEach(card => {
    const cardName = document.createElement("h3");
    const cardBlock = document.createElement("div");
    const cardMeaning = document.createElement("p");

    cardBlock.classList.add("card-result");

    cardName.textContent = card.name;
    cardBlock.appendChild(cardName);

    cardMeaning.textContent = card.meaning;
    cardBlock.appendChild(cardMeaning);
    
    cardResult.appendChild(cardBlock);
});

    selectedCards.forEach(card => {
        // Glavni element karte
        const cardElement = document.createElement("div");
        cardElement.classList.add("card-placeholder");

        // Prednja strana karte
        const cardFront = document.createElement("div");
        cardFront.classList.add("card-front");

        const cardImage = document.createElement("img");
        cardImage.src = "images/" + card.image;
        cardImage.alt = card.name;

        cardFront.appendChild(cardImage);

        // Stražnja strana karte
        const cardBack = document.createElement("div");
        cardBack.classList.add("card-back");

        const cardName = document.createElement("h3");
        cardName.textContent = card.name;

        const cardMeaning = document.createElement("p");
        cardMeaning.textContent = card.meaning;

        cardBack.appendChild(cardName);
        cardBack.appendChild(cardMeaning);

        // Spajanje obje strane u jednu kartu
        cardElement.appendChild(cardFront);
        cardElement.appendChild(cardBack);

        // Okretanje karte klikom
        cardElement.addEventListener("click", () => {
            cardElement.classList.toggle("flipped");
            cardElement.classList.toggle("selected");
        });

        cardArea.appendChild(cardElement);
    });
}


// Povezivanje gumba s funkcijom za izvlačenje
const oneCardButton = document.getElementById("one-card");
const threeCardsButton = document.getElementById("three-cards");
const fiveCardsButton = document.getElementById("five-cards");
oneCardButton.addEventListener("click", () => {
    drawCards(1);
});

threeCardsButton.addEventListener("click", () => {
    drawCards(3);
});

fiveCardsButton.addEventListener("click", () => {
    drawCards(5);
});

