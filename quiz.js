// Set Quiz timer to 10 minutes
let timeLeft = 600;
let startTime = Date.now();
let timerInterval;

const timerDisplay = document.getElementById("timer");
const quizForm = document.getElementById("quizForm");

let submitted = false;

// Displays countdown
function updateTimer() {
    let minutes = Math.floor(timeLeft / 60);
    let seconds = timeLeft % 60;

    timerDisplay.textContent =
        minutes + ":" + String(seconds).padStart(2, "0");

    if (timeLeft <= 60) {
        timerDisplay.style.color = "red";
    }

    if (timeLeft <= 0) {
        clearInterval(timerInterval);
        gradeQuiz();
        return;
    }

    timeLeft--;
}

timerInterval = setInterval(updateTimer, 1000);

// Answer Key
const answers = {
    q1: "search engine optimization",
    q2: ["title tag", "title element", "title"],
    q3: "b",
    q4: "b",
    q5: "a",
    q6: ["a", "d"],
    q7: "true",
    q8: "true",
    q9: "true",
    q10: "true"
};

// Grades quiz
function gradeQuiz() {

    if (submitted) return;

    submitted = true;
    clearInterval(timerInterval);

    quizForm.querySelectorAll("input").forEach(input => {
        input.disabled = true;
    });

    document.getElementById("submitBtn").disabled = true;

    let score = 0;
    let resultsHTML = "";

    // Calculates time spent
    let timeSpent = Math.floor((Date.now() - startTime) / 1000);

    let minutes = Math.floor(timeSpent / 60);
    let seconds = timeSpent % 60;

    // Loops through all questions
    for (let i = 1; i <= 10; i++) {

        let questionName = "q" + i;
        let userAnswer = "";
        let correctAnswer = answers[questionName];
        let isCorrect = false;

        if (i === 1 || i === 2) {

            userAnswer = document.getElementById(questionName)
                .value.trim().toLowerCase();

            if (i === 1) {
                isCorrect = userAnswer === correctAnswer;
            } else {
                isCorrect = correctAnswer.includes(userAnswer)
                    && userAnswer !== "";
            }

        } else if (i === 6) {

            let checked = document.querySelectorAll(
                'input[name="q6"]:checked'
            );

            userAnswer = Array.from(checked)
                .map(input => input.value)
                .sort();

            isCorrect =
                JSON.stringify(userAnswer) ===
                JSON.stringify([...correctAnswer].sort());

        } else {

            let selected = document.querySelector(
                'input[name="' + questionName + '"]:checked'
            );

            userAnswer = selected ? selected.value : "";

            isCorrect = userAnswer === correctAnswer;
        }

        if (isCorrect) {
            score++;
        }

        // Displays answer for each question
        let correctText = Array.isArray(correctAnswer)
            ? correctAnswer.join(", ")
            : correctAnswer;

        if (i === 1) {
            correctText = "Search Engine Optimization";
        } else if (i === 2) {
            correctText = "Title tag";
        } else if (i === 3) {
            correctText = "B. Improve a website's visibility in search engines";
        } else if (i === 4) {
            correctText = "B. Editing your paragraphs in your website";
        } else if (i === 5) {
            correctText = "A. Links from other websites that direct users to your website";
        } else if (i === 6) {
            correctText = "A, D";
        } else if (i >= 7) {
            correctText = correctAnswer.toUpperCase();
        }

        resultsHTML += `
            <div class="question-result">
                <h4>Question ${i}</h4>

                <p class="${isCorrect ? 'correct' : 'incorrect'}">
                    ${isCorrect ? 'Correct (+1 point)' : 'Incorrect (0 points)'}
                </p>

                <p>
                    <strong>Your Answer:</strong>
                    ${userAnswer.length === 0
                        ? "No answer"
                        : Array.isArray(userAnswer)
                            ? userAnswer.join(", ")
                            : userAnswer}
                </p>

                <p>
                    <strong>Correct Answer:</strong>
                    ${correctText}
                </p>
            </div>
        `;
    }

    // Calculate final percentage
    let percentage = score * 10;

    let result = percentage >= 70 ? "PASS" : "FAIL";

    let resultClass = percentage >= 70 ? "pass" : "fail";

    // Display overall results
    document.getElementById("scoreDisplay").innerHTML = `
        <h3 class="${resultClass}">
            Overall Result: ${result}
        </h3>

        <h3>Total Score: ${score}/10 (${percentage}%)</h3>
    `;

    document.getElementById("timeDisplay").innerHTML = `
        <p><strong>Time Spent:</strong>
        ${minutes} minutes and ${seconds} seconds</p>
    `;

    document.getElementById("questionResults").innerHTML =
        resultsHTML;

    document.getElementById("results").style.display = "block";

    // Move to results
    document.getElementById("results").scrollIntoView({
        behavior: "smooth"
    });
}

// Submit quiz
quizForm.addEventListener("submit", function(event) {

    event.preventDefault();
    gradeQuiz();

});

// Reset quiz
quizForm.addEventListener("reset", function() {

    clearInterval(timerInterval);

    submitted = false;
    timeLeft = 600;
    startTime = Date.now();

    document.getElementById("results").style.display = "none";

    timerDisplay.textContent = "10:00";
    timerDisplay.style.color = "#174b91";

    document.getElementById("submitBtn").disabled = false;

    quizForm.querySelectorAll("input").forEach(input => {
        input.disabled = false;
    });

    timerInterval = setInterval(updateTimer, 1000);

});