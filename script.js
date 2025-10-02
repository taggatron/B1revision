// Biology B1 Revision Flashcard Data
const flashcards = [
    {
        id: 1,
        question: "What is meant by a Eukaryotic / prokaryotic cell?",
        answer: "Eukaryotic cells have a nucleus enclosed by a nuclear membrane and membrane-bound organelles (e.g., plant and animal cells). Prokaryotic cells lack a true nucleus and membrane-bound organelles - their genetic material is freely distributed in the cytoplasm (e.g., bacteria)."
    },
    {
        id: 2,
        question: "How do you calculate the magnification of an image?",
        answer: "Magnification = Image size ÷ Actual size. This can be rearranged to: Image size = Magnification × Actual size, or Actual size = Image size ÷ Magnification."
    },
    {
        id: 3,
        question: "An image of a cell is 5 cm in diameter. It has been magnified x 1000. What is the actual size of the cell?",
        answer: "Actual size = Image size ÷ Magnification = 5 cm ÷ 1000 = 0.005 cm = 0.05 mm = 50 μm (micrometers)"
    },
    {
        id: 4,
        question: "How do we prepare cells to view down a microscope?",
        answer: "1. Place specimen on slide 2. Add a drop of water/stain 3. Lower coverslip at an angle to avoid air bubbles 4. Start with lowest magnification objective lens 5. Focus using coarse then fine adjustment 6. Increase magnification if needed"
    },
    {
        id: 5,
        question: "What is meant by the lock and key mechanism for enzymes?",
        answer: "The lock and key model explains enzyme specificity. The enzyme (lock) has an active site with a specific shape that exactly fits the substrate (key). Only substrates with the complementary shape can bind to the active site to form an enzyme-substrate complex."
    },
    {
        id: 6,
        question: "What are meant by optimum conditions for an enzyme?",
        answer: "Optimum conditions are the temperature and pH at which an enzyme works most effectively - showing maximum activity. For human enzymes, this is typically around 37°C and pH 7.4, though this varies by enzyme."
    },
    {
        id: 7,
        question: "How does temperature/pH/substrate concentration affect the rate of an enzyme reaction?",
        answer: "Temperature: Rate increases until optimum, then decreases as enzyme denatures. pH: Rate is highest at optimum pH, decreases either side as enzyme changes shape. Substrate concentration: Rate increases until all active sites are saturated, then levels off."
    },
    {
        id: 8,
        question: "State the names of 4 digestive enzymes (and their substrates).",
        answer: "1. Amylase (breaks down starch) 2. Pepsin (breaks down proteins in stomach) 3. Lipase (breaks down lipids/fats) 4. Trypsin (breaks down proteins in small intestine)"
    },
    {
        id: 9,
        question: "How can we investigate the action of lipase? (think milk!)",
        answer: "Use milk (contains fat), add lipase enzyme and pH indicator. As lipase breaks down fats into fatty acids, the pH decreases (becomes more acidic). Measure pH change over time using pH indicator or pH meter to show enzyme activity."
    },
    {
        id: 10,
        question: "What is the word and symbol equation for aerobic respiration?",
        answer: "Word equation: Glucose + Oxygen → Carbon dioxide + Water + Energy(ATP). Symbol equation: C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + ATP"
    },
    {
        id: 11,
        question: "Why do muscle cells have a lot of mitochondria?",
        answer: "Muscle cells need large amounts of energy for contraction. Mitochondria are the site of aerobic respiration where ATP (energy) is produced. More mitochondria means more sites for respiration, producing more ATP to meet the high energy demands of muscle cells."
    },
    {
        id: 12,
        question: "What are the products of anaerobic respiration in animals and yeast?",
        answer: "Animals: Glucose → Lactic acid + Energy(ATP). Yeast: Glucose → Ethanol + Carbon dioxide + Energy(ATP). Both produce less ATP than aerobic respiration."
    },
    {
        id: 13,
        question: "Where does photosynthesis happen?",
        answer: "Photosynthesis occurs in the chloroplasts of plant cells, specifically in the chlorophyll-containing structures called thylakoids within the chloroplasts. It mainly happens in the leaves, particularly in the palisade mesophyll cells."
    },
    {
        id: 14,
        question: "What are the three limiting factors of photosynthesis?",
        answer: "1. Light intensity - more light increases rate until saturation 2. Carbon dioxide concentration - higher CO₂ increases rate until saturation 3. Temperature - higher temperature increases rate until enzymes denature"
    },
    {
        id: 15,
        question: "How can we investigate factors that affect the rate of photosynthesis?",
        answer: "Use aquatic plants (e.g., Elodea) and count oxygen bubbles produced, or measure oxygen volume collected. Control variables: temperature (water bath), CO₂ (sodium hydrogencarbonate), light intensity (distance from lamp). Change one factor at a time."
    },
    {
        id: 16,
        question: "How do you calculate a percentage of an amount?",
        answer: "Percentage = (Part/Whole) × 100. For example, if 20 out of 50 students passed: (20/50) × 100 = 40%. To find a percentage of an amount: (percentage/100) × amount."
    }
];

// Initialize the flashcard app
document.addEventListener('DOMContentLoaded', function() {
    const container = document.getElementById('flashcard-container');
    const resetButton = document.getElementById('reset-button');
    
    // Create flashcards
    function createFlashcards() {
        container.innerHTML = '';
        
        flashcards.forEach(card => {
            const flashcardElement = document.createElement('div');
            flashcardElement.className = 'flashcard';
            flashcardElement.setAttribute('data-id', card.id);
            
            flashcardElement.innerHTML = `
                <div class="card-inner">
                    <div class="card-front">
                        <div class="question-number">Question ${card.id}</div>
                        <div class="question-text">${card.question}</div>
                        <div class="click-hint">Click to reveal answer</div>
                    </div>
                    <div class="card-back">
                        <div class="answer-label">Answer ${card.id}</div>
                        <div class="answer-text">${card.answer}</div>
                        <div class="click-hint">Click to show question</div>
                    </div>
                </div>
            `;
            
            // Add click handler
            flashcardElement.addEventListener('click', function() {
                this.classList.toggle('flipped');
            });
            
            container.appendChild(flashcardElement);
        });
    }
    
    // Reset all cards
    function resetAllCards() {
        const allCards = document.querySelectorAll('.flashcard');
        allCards.forEach(card => {
            card.classList.remove('flipped');
        });
    }
    
    // Initialize
    createFlashcards();
    
    // Add reset button functionality
    resetButton.addEventListener('click', resetAllCards);
});