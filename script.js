const traitButtons = document.querySelectorAll('.trait');
let selectedTraits = [];

traitButtons.forEach(button => {
    button.addEventListener('click', () => {
        const trait = button.textContent;
        if (selectedTraits.includes(trait)) {
            selectedTraits = selectedTraits.filter(t => t !== trait);
            button.classList.remove('selected');
        } else if (selectedTraits.length < 3) {
            selectedTraits.push(trait);
            button.classList.add('selected');
        } else {
            alert('You can only select three traits!');
        }
    });
});

const characters = [
    {
        name: "Geet",
        traits: ["Talkative", "Bubbly", "Impulsive"],
        image: "geet.jpeg",
        description: "You are full of life, passionate, and unapologetically yourself, even if it means breaking social norms."
    },
    {
        name: "Bunny/Kabir",
        traits: ["Impulsive", "Ambitious", "Self-Obsessed"],
        image: "bunny.jpeg",
        description: "You have adventurous spirit, ambition, and zest for life. You are driven by a desire to explore the world."
    },
    {
        name: "Ved",
        traits: ["Introvert", "Creative", "Sensitive"],
        image: "ved.jpeg",
        description: "You have vibrant imagination, love for stories, and insane capacity for joy and spontaneity."
    },
    {
        name: "Kaira",
        traits: ["Sensitive", "Ambitious", "Introvert"],
        image: "kaira.jpg",
        description: "You are a free-spirited, talented, and independent young woman who is also vulnerable and sometimes stubborn."
    },
    {
        name: "Veronica",
        traits: ["Impulsive", "Extrovert", "Stylish"],
        image: "veronica.jpeg",
        description: "You are a feisty, confident, and fun-loving character. Bold, carefree, yet vulnerable inside."
    },
    {
        name: "Rancho",
        traits: ["Studious", "Creative", "Calm"],
        image: "rancho.webp",
        description: "Optimistic, rebellious, and genuine. You challenge conventions and inspire with knowledge."
    },
    {
        name: "Pooh",
        traits: ["Stylish", "Self-Obsessed", "Extrovert"],
        image: "pooh.jpg",
        description: "A confident person with a strong sense of self-love and unapologetically glamorous personality."
    },
    {
        name: "Rani",
        traits: ["Introvert", "Courageous", "Sensitive"],
        image: "queen.jpg",
        description: "A shy and obedient girl, conforming to norms but discovering inner strength."
    },
    {
        name: "Imraan",
        traits: ["Humorous", "Sensitive", "Creative"],
        image: "imraan.jpeg",
        description: "Witty and artistic, masking vulnerability with humor. Emotionally complex."
    },
    {
        name: "Aman",
        traits: ["Loving", "Humorous", "Calm"],
        image: "aman.jpg",
        description: "Charming, joyful, and warm. You bring light and laughter everywhere."
    }
];

const matchBtn = document.querySelector('#final');

matchBtn.addEventListener('click', () => {
    let bestMatch = null;
    let maxMatches = 0;

    characters.forEach(character => {
        let matchCount = character.traits.filter(trait => selectedTraits.includes(trait)).length;
        if (matchCount > maxMatches) {
            maxMatches = matchCount;
            bestMatch = character;
        }
    });

    if (bestMatch) {
        showResult(bestMatch);
    } else {
        alert("Please select traits first!");
    }
});

//function to display result
function showResult(character) {
    const container = document.querySelector('.container');
    container.innerHTML = `
        <div class="result">
            <h1>Your Movie Character Match:</h1>
            <h2>${character.name}</h2>
            <img src="${character.image}" alt="${character.name}">
            <p>${character.description}</p>
            <button onclick="window.location.reload()">Try Again</button>
        </div>
    `;
}
