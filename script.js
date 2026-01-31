// Questions and answers
const questions = [
    { id: 1, question: "What are the active participants and contributors in the Marinade community called?", answer: "CHEF", row: 0, col: 0, direction: "horizontal" },
    { id: 2, question: "What blockchain does Marinade run on?", answer: "SOLANA", row: 2, col: 0, direction: "horizontal" },
    { id: 3, question: "What token does a user receive after staking SOL on Marinade?", answer: "MSOL", row: 4, col: 0, direction: "horizontal" },
    { id: 4, question: "What is the main goal of Marinade: decentralization?", answer: "VALIDATORS", row: 6, col: 0, direction: "horizontal" },
    { id: 5, question: "What is the name of the Marinade Finance governance token?", answer: "MNDE", row: 8, col: 0, direction: "horizontal" },
    { id: 6, question: "What type of staking allows tokens to be used in DeFi?", answer: "LIQUID", row: 10, col: 0, direction: "horizontal" },
    { id: 7, question: "What is the quick unstake tool?", answer: "INSTANTUNSTAKE", row: 12, col: 0, direction: "horizontal" },
    { id: 8, question: "What does the chef say every morning?", answer: "GMARINADE", row: 14, col: 0, direction: "horizontal" },
    { id: 9, question: "What is the name of Marinade's 18-year-old marketer?", answer: "WOMBAT", row: 16, col: 0, direction: "horizontal" },
    { id: 10, question: "Is Marinade's protocol type - centralized or...", answer: "DECENTRALIZED", row: 18, col: 0, direction: "horizontal" }
];

let userAnswers = {};
let currentQuestion = null;

// Calculate grid dimensions
const maxCols = Math.max(...questions.map(q => q.col + q.answer.length));
const maxRows = questions[questions.length - 1].row + 1;

// Initialize game
function initGame() {
    const grid = document.getElementById('crosswordGrid');
    grid.style.gridTemplateColumns = `repeat(${maxCols}, 38px)`;
    
    // Create grid cells
    for (let row = 0; row < maxRows; row++) {
        for (let col = 0; col < maxCols; col++) {
            const cell = document.createElement('div');
            cell.className = 'crossword-cell empty';
            cell.dataset.row = row;
            cell.dataset.col = col;
            grid.appendChild(cell);
        }
    }
    
    // Place questions
    questions.forEach(q => {
        userAnswers[q.id] = '';
        for (let i = 0; i < q.answer.length; i++) {
            const cell = getCellAt(q.row, q.col + i);
            cell.classList.remove('empty');
            cell.dataset.questionId = q.id;
            cell.dataset.letterIndex = i;
            
            if (i === 0) {
                cell.classList.add('number');
                const numberSpan = document.createElement('span');
                numberSpan.className = 'cell-number';
                numberSpan.textContent = q.id;
                cell.appendChild(numberSpan);
                cell.addEventListener('click', () => openQuestion(q.id));
            }
        }
    });
}

function getCellAt(row, col) {
    return document.querySelector(`[data-row="${row}"][data-col="${col}"]`);
}

function openQuestion(questionId) {
    currentQuestion = questions.find(q => q.id === questionId);
    const modal = document.getElementById('questionModal');
    const questionText = document.getElementById('questionText');
    const answerInput = document.getElementById('answerInput');
    
    questionText.textContent = `${currentQuestion.id}. ${currentQuestion.question}`;
    answerInput.innerHTML = '';
    
    const savedAnswer = userAnswers[questionId] || '';
    for (let i = 0; i < currentQuestion.answer.length; i++) {
        const input = document.createElement('input');
        input.type = 'text';
        input.maxLength = 1;
        input.value = savedAnswer[i] || '';
        input.dataset.index = i;
        
        input.addEventListener('input', (e) => {
            e.target.value = e.target.value.toUpperCase();
            if (e.target.value && i < currentQuestion.answer.length - 1) {
                answerInput.children[i + 1].focus();
            }
        });
        
        input.addEventListener('keydown', (e) => {
            if (e.key === 'Backspace' && !e.target.value && i > 0) {
                answerInput.children[i - 1].focus();
            }
        });
        
        answerInput.appendChild(input);
    }
    
    modal.classList.add('show');
    setTimeout(() => answerInput.children[0].focus(), 100);
}

function closeModal() {
    document.getElementById('questionModal').classList.remove('show');
}

function saveAnswer() {
    const answerInput = document.getElementById('answerInput');
    let answer = '';
    
    for (let input of answerInput.children) {
        answer += input.value || ' ';
    }
    
    userAnswers[currentQuestion.id] = answer;
    
    // Update grid
    for (let i = 0; i < currentQuestion.answer.length; i++) {
        const cell = getCellAt(currentQuestion.row, currentQuestion.col + i);
        const letterSpan = cell.querySelector('.letter') || document.createElement('span');
        letterSpan.className = 'letter';
        letterSpan.textContent = answer[i] || '';
        if (!cell.querySelector('.letter')) {
            cell.appendChild(letterSpan);
        }
    }
    
    closeModal();
}

function checkAnswers() {
    let allCorrect = true;
    
    questions.forEach(q => {
        const userAnswer = (userAnswers[q.id] || '').replace(/ /g, '');
        const isCorrect = userAnswer === q.answer;
        
        if (!isCorrect) allCorrect = false;
        
        for (let i = 0; i < q.answer.length; i++) {
            const cell = getCellAt(q.row, q.col + i);
            cell.classList.remove('correct', 'incorrect');
            
            if (userAnswer) {
                cell.classList.add(isCorrect ? 'correct' : 'incorrect');
            }
        }
    });
}

// Event listeners
document.getElementById('startBtn').addEventListener('click', () => {
    document.getElementById('menuScreen').classList.remove('active');
    document.getElementById('gameScreen').classList.add('active');
});

document.getElementById('backBtn').addEventListener('click', () => {
    document.getElementById('gameScreen').classList.remove('active');
    document.getElementById('menuScreen').classList.add('active');
});

document.getElementById('twitterBtn').addEventListener('click', () => {
    window.open('https://x.com/marinadefinance', '_blank');
});

document.getElementById('siteBtn').addEventListener('click', () => {
    window.open('https://marinade.finance/', '_blank');
});

document.querySelector('.close-btn').addEventListener('click', closeModal);

document.getElementById('questionModal').addEventListener('click', (e) => {
    if (e.target.id === 'questionModal') {
        closeModal();
    }
});

document.getElementById('doneBtn').addEventListener('click', saveAnswer);

document.getElementById('submitBtn').addEventListener('click', checkAnswers);

// Initialize on load
window.addEventListener('load', initGame);
