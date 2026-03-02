// Theme Toggle
const themeToggle = document.getElementById('theme-toggle');
const currentTheme = localStorage.getItem('theme') ? localStorage.getItem('theme') : null;

if (currentTheme) {
    document.documentElement.setAttribute('data-theme', currentTheme);
    if (currentTheme === 'dark') {
        themeToggle.textContent = 'Light Mode';
    }
}

themeToggle.addEventListener('click', () => {
    let theme = document.documentElement.getAttribute('data-theme');
    if (theme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'light');
        localStorage.setItem('theme', 'light');
        themeToggle.textContent = 'Dark Mode';
    } else {
        document.documentElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
        themeToggle.textContent = 'Light Mode';
    }
});

// Quizzes Data
const quizzes = [
    {
        title: "Quiz 1: Headline Detective",
        questions: [
            {
                q: '"TEENS ARE COMPLETELY ADDICTED TO THEIR PHONES AND IT WILL RUIN SOCIETY!"',
                options: ["Straight News", "Opinion", "Clickbait"],
                answer: 2,
                explanation: "This is clickbait. It uses all caps, extreme language ('ruin society'), and targets your emotions of fear and outrage."
            },
            {
                q: '"City Council Approves New $4.5 Million Education Budget"',
                options: ["Straight News", "Opinion", "Clickbait"],
                answer: 0,
                explanation: "This is straight news. It reports a factual event without using loaded adjectives or telling you how to feel about it."
            },
            {
                q: '"The New Superhero Movie Is An Absolute Disaster And Here Is Why"',
                options: ["Straight News", "Opinion", "Clickbait"],
                answer: 1,
                explanation: "This is opinion. Words like 'disaster' are subjective evaluations, indicating this is a review, not hard news."
            }
        ]
    },
    {
        title: "Quiz 2: Spot the Red Flag",
        questions: [
            {
                q: '"According to a source close to the investigation, the mayor is absolutely furious and plans to fire everyone tomorrow."',
                options: ["Loaded Language", "Anonymous Source", "False Dilemma"],
                answer: 1,
                explanation: "Anonymous Source. 'A source close to the investigation' is unnamed, meaning you can't verify their credibility or bias."
            },
            {
                q: '"The vicious, unhinged, and totally disastrous new policy is going to destroy the local park forever."',
                options: ["Loaded Language", "Anonymous Source", "Strawman"],
                answer: 0,
                explanation: "Loaded Language. Adjectives like 'vicious' and 'unhinged' tell you how to feel rather than simply stating the facts of the policy."
            }
        ]
    },
    {
        title: "Quiz 3: SIFT in Action",
        questions: [
            {
                q: 'You are scrolling TikTok and see a video that makes you incredibly angry. Your blood is boiling. What is the very first thing you should do?',
                options: ["Investigate the Source", "Stop (Check your emotions)", "Trace the Claims"],
                answer: 1,
                explanation: "Stop. When your emotions are high, you are most susceptible to manipulation. Before sharing or reacting, pause."
            },
            {
                q: 'You see an article claiming "A New Study Proves Energy Drinks Cause Your Teeth To Fall Out!" How do you verify this?',
                options: ["Read the article's comments", "Trace the claims back to the original scientific study", "Check the website's 'About Us' page"],
                answer: 1,
                explanation: "Trace. You must find the actual study the article references to see if the clickbait headline exaggerates the scientific data."
            }
        ]
    }
];

let currentQuizIndex = 0;
let currentQuestionIndex = 0;
let score = 0;
let passes = 0;

const quizApp = document.getElementById('quiz-app');
const certArea = document.getElementById('certificate-area');

function renderQuiz() {
    if (currentQuizIndex >= quizzes.length) {
        quizApp.innerHTML = `<h3>All quizzes completed!</h3><p>You passed ${passes} out of ${quizzes.length} tests.</p>`;
        if (passes === quizzes.length) {
            certArea.style.display = 'block';
        }
        return;
    }

    const quiz = quizzes[currentQuizIndex];
    if (currentQuestionIndex >= quiz.questions.length) {
        // Quiz finished
        const percent = score / quiz.questions.length;
        if (percent >= 0.6) {
            passes++;
            quizApp.innerHTML = `<div class="quiz-container">
                <h3>${quiz.title} - Passed!</h3>
                <p>Great job! You scored ${score}/${quiz.questions.length}.</p>
                <button class="btn" onclick="nextQuiz()">Next Quiz</button>
            </div>`;
        } else {
            quizApp.innerHTML = `<div class="quiz-container">
                <h3>${quiz.title} - Failed</h3>
                <p>You scored ${score}/${quiz.questions.length}. You need to review the material and try again.</p>
                <button class="btn" onclick="retryQuiz()">Retry Quiz</button>
            </div>`;
        }
        return;
    }

    const q = quiz.questions[currentQuestionIndex];
    let optionsHtml = '';
    q.options.forEach((opt, index) => {
        optionsHtml += `<button class="option-btn" onclick="checkAnswer(${index})">${opt}</button>`;
    });

    quizApp.innerHTML = `
        <div class="quiz-container">
            <div class="quiz-header">
                <h3>${quiz.title}</h3>
                <span>Question ${currentQuestionIndex + 1} of ${quiz.questions.length}</span>
            </div>
            <div class="question-text">${q.q}</div>
            <div class="options-grid" id="options-grid">
                ${optionsHtml}
            </div>
            <div id="feedback" class="feedback"></div>
            <br>
            <button class="btn" id="next-btn" style="display:none;" onclick="nextQuestion()">Next Question</button>
        </div>
    `;
}

// Ensure global scope for inline onclick handlers
window.checkAnswer = function(selectedIndex) {
    const quiz = quizzes[currentQuizIndex];
    const q = quiz.questions[currentQuestionIndex];
    const feedbackBox = document.getElementById('feedback');
    const optionsGrid = document.getElementById('options-grid');
    const nextBtn = document.getElementById('next-btn');

    // Disable buttons
    Array.from(optionsGrid.children).forEach(btn => btn.disabled = true);

    if (selectedIndex === q.answer) {
        score++;
        feedbackBox.className = 'feedback correct';
        feedbackBox.innerHTML = `<strong>Correct!</strong> ${q.explanation}`;
    } else {
        feedbackBox.className = 'feedback incorrect';
        feedbackBox.innerHTML = `<strong>Incorrect.</strong> ${q.explanation}`;
    }
    
    nextBtn.style.display = 'inline-block';
}

window.nextQuestion = function() {
    currentQuestionIndex++;
    renderQuiz();
}

window.nextQuiz = function() {
    currentQuizIndex++;
    currentQuestionIndex = 0;
    score = 0;
    renderQuiz();
}

window.retryQuiz = function() {
    currentQuestionIndex = 0;
    score = 0;
    renderQuiz();
}

// Initialize Quizzes
renderQuiz();

// Certificate Generation
document.getElementById('generate-cert-btn').addEventListener('click', () => {
    const nameInput = document.getElementById('student-name').value;
    if (!nameInput) {
        alert("Please enter your name first!");
        return;
    }

    const dateStr = new Date().toLocaleDateString();
    document.getElementById('cert-name-display').innerText = nameInput;
    document.getElementById('cert-date').innerText = "Issued: " + dateStr;
    
    const certElement = document.getElementById('cert-template');
    certElement.style.position = 'static'; // Temporarily show it to canvas
    certElement.style.left = '0';
    
    html2canvas(certElement, { scale: 2 }).then(canvas => {
        const imgData = canvas.toDataURL('image/png');
        const pdf = new jspdf.jsPDF({
            orientation: 'landscape',
            unit: 'px',
            format: [800, 600]
        });
        
        pdf.addImage(imgData, 'PNG', 0, 0, 800, 600);
        pdf.save(`${nameInput.replace(/ /g, '_')}_Media_Literacy_Certificate.pdf`);
        
        // Hide it again
        certElement.style.position = 'absolute';
        certElement.style.left = '-9999px';
    });
});
