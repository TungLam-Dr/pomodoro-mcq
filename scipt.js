// --- Logic Pomodoro ---
let timeLeft = 25 * 60; // 25 phút
let timerInterval;

function updateDisplay() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    document.getElementById('time-display').innerText = `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
}

function startTimer() {
    clearInterval(timerInterval);
    timerInterval = setInterval(() => {
        if (timeLeft > 0) { timeLeft--; updateDisplay(); } 
        else { clearInterval(timerInterval); alert("Hết giờ! Nghỉ ngơi thôi."); }
    }, 1000);
}

function resetTimer() {
    clearInterval(timerInterval); timeLeft = 25 * 60; updateDisplay();
}

// --- Logic MCQ ---
let currentQuestion = {};

// Gọi dữ liệu từ file JSON
fetch('data.json')
    .then(response => response.json())
    .then(data => {
        currentQuestion = data[0]; // Lấy câu đầu tiên làm ví dụ
        displayQuestion();
    });

function displayQuestion() {
    document.getElementById('question-text').innerText = currentQuestion.question;
    const optionsContainer = document.getElementById('options-container');
    optionsContainer.innerHTML = '';
    
    currentQuestion.options.forEach((opt, index) => {
        const btn = document.createElement('button');
        btn.className = 'option';
        btn.innerText = opt;
        btn.onclick = () => checkAnswer(index);
        optionsContainer.appendChild(btn);
    });
}

function checkAnswer(index) {
    const explanationDiv = document.getElementById('explanation');
    explanationDiv.style.display = 'block';
    
    if (index === currentQuestion.correctIndex) {
        explanationDiv.innerHTML = `<span style="color: green;"><b>Chính xác!</b></span> <br><br> ${currentQuestion.explanation}`;
    } else {
        explanationDiv.innerHTML = `<span style="color: red;"><b>Sai rồi!</b></span> <br><br> ${currentQuestion.explanation}`;
    }
}