/* =========================================================
   PLACEPREP SHARED JAVASCRIPT
   Works on every PlacePrep page without a backend.
========================================================= */

document.addEventListener("DOMContentLoaded", function () {

    /* PAGE READY */
    document.body.classList.add("page-loaded");

    /* SCROLL REVEAL */
    const revealElements = document.querySelectorAll(
        ".category-card, .benefit, .why-card, .dashboard-card"
    );

    if ("IntersectionObserver" in window) {
        const revealObserver = new IntersectionObserver(
            function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("show");
                        revealObserver.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.12 }
        );

        revealElements.forEach(function (element) {
            element.classList.add("reveal");
            revealObserver.observe(element);
        });
    } else {
        revealElements.forEach(function (element) {
            element.classList.add("reveal", "show");
        });
    }

    /* BUTTON PRESS EFFECT */
    document.querySelectorAll(
        ".primary-btn, .secondary-btn, .signup-btn, .login-btn, .cta-button"
    ).forEach(function (button) {
        button.addEventListener("mousedown", function () {
            this.classList.add("button-pressed");
        });

        button.addEventListener("mouseup", function () {
            this.classList.remove("button-pressed");
        });

        button.addEventListener("mouseleave", function () {
            this.classList.remove("button-pressed");
        });
    });

    /* PERCENTAGE MOCK TEST */
    initPercentageQuiz();
});


/* =========================================================
   PLACEPREP - PERCENTAGE MOCK TEST
   100-question bank | 10 random questions | 10 minutes
========================================================= */

function initPercentageQuiz() {
    const startButton = document.getElementById("startQuizButton");

    /* This function runs on every PlacePrep page.
       If this is not the Percentage page, safely do nothing. */
    if (!startButton) {
        return;
    }

    const questions = PERCENTAGE_QUESTION_BANK;
    const testSize = 10;
    const testTime = 10 * 60;

    let testQuestions = [];
    let currentQuestion = 0;
    let score = 0;
    let selectedAnswer = null;
    let answered = false;
    let remainingSeconds = testTime;
    let timerId = null;
    let testRunning = false;

    const quizStart = document.getElementById("quizStart");
    const quizTest = document.getElementById("quizTest");
    const resultBox = document.getElementById("resultBox");

    const questionNumber = document.getElementById("questionNumber");
    const scoreText = document.getElementById("scoreText");
    const questionText = document.getElementById("questionText");
    const optionsContainer = document.getElementById("optionsContainer");
    const progressFill = document.getElementById("progressFill");
    const nextButton = document.getElementById("nextButton");
    const timer = document.getElementById("quizTimer");
    const feedback = document.getElementById("quizFeedback");

    const finalScore = document.getElementById("finalScore");
    const correctCount = document.getElementById("correctCount");
    const wrongCount = document.getElementById("wrongCount");
    const accuracyPercent = document.getElementById("accuracyPercent");
    const resultMessage = document.getElementById("resultMessage");
    const resultIcon = document.getElementById("resultIcon");
    const restartButton = document.getElementById("restartQuizButton");

    function shuffle(array) {
        const copy = [...array];

        for (let i = copy.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [copy[i], copy[j]] = [copy[j], copy[i]];
        }

        return copy;
    }

    function formatTime(seconds) {
        const minutes = Math.floor(seconds / 60);
        const secondsPart = seconds % 60;

        return (
            String(minutes).padStart(2, "0") +
            ":" +
            String(secondsPart).padStart(2, "0")
        );
    }

    function updateTimer() {
        timer.textContent = formatTime(Math.max(remainingSeconds, 0));

        if (remainingSeconds <= 120) {
            timer.classList.add("warning");
        } else {
            timer.classList.remove("warning");
        }
    }

    function startTimer() {
        clearInterval(timerId);

        updateTimer();

        timerId = setInterval(function () {
            remainingSeconds--;

            updateTimer();

            if (remainingSeconds <= 0) {
                clearInterval(timerId);
                finishQuiz(true);
            }
        }, 1000);
    }

    function startQuiz() {
        clearInterval(timerId);

        testQuestions = shuffle(questions).slice(0, testSize);
        currentQuestion = 0;
        score = 0;
        selectedAnswer = null;
        answered = false;
        remainingSeconds = testTime;
        testRunning = true;

        quizStart.style.display = "none";
        resultBox.style.display = "none";
        quizTest.style.display = "block";

        startTimer();
        loadQuestion();
    }

    function loadQuestion() {
        const current = testQuestions[currentQuestion];

        selectedAnswer = null;
        answered = false;

        questionNumber.textContent =
            "Question " + (currentQuestion + 1) + " of " + testSize;

        scoreText.textContent = "Score: " + score;

        progressFill.style.width =
            ((currentQuestion + 1) / testSize) * 100 + "%";

        questionText.textContent = current.question;

        optionsContainer.innerHTML = "";

        feedback.textContent = "";
        feedback.className = "feedback";

        nextButton.disabled = true;
        nextButton.textContent =
            currentQuestion === testSize - 1
                ? "Submit Test →"
                : "Next →";

        /* Randomize the answer choices too. */
        const options = current.options.map(function (text, index) {
            return {
                text: text,
                correct: index === current.answer
            };
        });

        shuffle(options).forEach(function (option) {
            const button = document.createElement("button");

            button.type = "button";
            button.className = "option";
            button.textContent = option.text;
            button.dataset.correct =
                option.correct ? "true" : "false";

            button.addEventListener("click", function () {
                if (answered) {
                    return;
                }

                document.querySelectorAll(".option").forEach(function (item) {
                    item.classList.remove("selected");
                });

                button.classList.add("selected");
                selectedAnswer = button;
                nextButton.disabled = false;
            });

            optionsContainer.appendChild(button);
        });
    }

    function submitAnswer() {
        if (!selectedAnswer || answered) {
            return;
        }

        answered = true;

        const isCorrect =
            selectedAnswer.dataset.correct === "true";

        document.querySelectorAll(".option").forEach(function (button) {
            button.disabled = true;

            if (button.dataset.correct === "true") {
                button.classList.add("correct");
            }
        });

        if (isCorrect) {
            score++;

            selectedAnswer.classList.add("correct");

            feedback.textContent = "✓ Correct!";
            feedback.className = "feedback good";
        } else {
            selectedAnswer.classList.add("wrong");

            feedback.textContent =
                "✗ Incorrect — the correct answer is highlighted.";
            feedback.className = "feedback bad";
        }

        scoreText.textContent = "Score: " + score;
        nextButton.disabled = false;
    }

    function finishQuiz(timeUp) {
        if (!testRunning) {
            return;
        }

        testRunning = false;
        clearInterval(timerId);

        const wrong = testSize - score;
        const accuracy = Math.round((score / testSize) * 100);

        quizTest.style.display = "none";
        resultBox.style.display = "block";

        finalScore.textContent = score + " / " + testSize;
        correctCount.textContent = score;
        wrongCount.textContent = wrong;
        accuracyPercent.textContent = accuracy + "%";

        if (timeUp) {
            resultIcon.textContent = "⏰";
            resultMessage.textContent =
                "Time is up! Unanswered questions are counted as wrong.";
        } else if (accuracy >= 80) {
            resultIcon.textContent = "🏆";
            resultMessage.textContent =
                "Excellent! Your percentage concepts are strong.";
        } else if (accuracy >= 60) {
            resultIcon.textContent = "🔥";
            resultMessage.textContent =
                "Good attempt! Practice more to improve your speed.";
        } else {
            resultIcon.textContent = "💪";
            resultMessage.textContent =
                "Good start! Review the concepts and try again.";
        }

        localStorage.setItem(
            "placeprep_percentage_result",
            JSON.stringify({
                score: score,
                total: testSize,
                accuracy: accuracy,
                timeUp: timeUp,
                date: new Date().toISOString()
            })
        );
    }

    nextButton.addEventListener("click", function () {
        if (!answered) {
            submitAnswer();
            return;
        }

        if (currentQuestion < testSize - 1) {
            currentQuestion++;
            loadQuestion();
        } else {
            finishQuiz(false);
        }
    });

    startButton.addEventListener("click", startQuiz);

    restartButton.addEventListener("click", startQuiz);
}


/* =========================================================
   PERCENTAGE QUESTION BANK
   100 placement-oriented questions
========================================================= */

const PERCENTAGE_QUESTION_BANK = [
    {
        "question": "What is 10% of 250?",
        "options": [
            "15",
            "20",
            "25",
            "30"
        ],
        "answer": 2
    },
    {
        "question": "What is 20% of 450?",
        "options": [
            "80",
            "90",
            "100",
            "110"
        ],
        "answer": 1
    },
    {
        "question": "What is 25% of 320?",
        "options": [
            "60",
            "70",
            "80",
            "90"
        ],
        "answer": 2
    },
    {
        "question": "What is 50% of 780?",
        "options": [
            "350",
            "390",
            "420",
            "450"
        ],
        "answer": 1
    },
    {
        "question": "What is 5% of 600?",
        "options": [
            "20",
            "25",
            "30",
            "35"
        ],
        "answer": 2
    },
    {
        "question": "What is 15% of 200?",
        "options": [
            "20",
            "25",
            "30",
            "35"
        ],
        "answer": 2
    },
    {
        "question": "What is 30% of 900?",
        "options": [
            "240",
            "270",
            "300",
            "330"
        ],
        "answer": 1
    },
    {
        "question": "What percentage is 45 of 180?",
        "options": [
            "20%",
            "25%",
            "30%",
            "35%"
        ],
        "answer": 1
    },
    {
        "question": "What percentage is 72 of 240?",
        "options": [
            "25%",
            "30%",
            "35%",
            "40%"
        ],
        "answer": 1
    },
    {
        "question": "What percentage is 84 of 120?",
        "options": [
            "60%",
            "65%",
            "70%",
            "75%"
        ],
        "answer": 2
    },
    {
        "question": "40 is what percentage of 160?",
        "options": [
            "20%",
            "25%",
            "30%",
            "35%"
        ],
        "answer": 1
    },
    {
        "question": "75 is what percentage of 300?",
        "options": [
            "20%",
            "25%",
            "30%",
            "35%"
        ],
        "answer": 1
    },
    {
        "question": "What is 12.5% of 400?",
        "options": [
            "40",
            "45",
            "50",
            "55"
        ],
        "answer": 2
    },
    {
        "question": "What is 2.5% of 800?",
        "options": [
            "15",
            "20",
            "25",
            "30"
        ],
        "answer": 1
    },
    {
        "question": "What is 35% of 200?",
        "options": [
            "60",
            "70",
            "80",
            "90"
        ],
        "answer": 1
    },
    {
        "question": "What is 40% of 350?",
        "options": [
            "120",
            "130",
            "140",
            "150"
        ],
        "answer": 2
    },
    {
        "question": "What is 60% of 450?",
        "options": [
            "240",
            "270",
            "300",
            "330"
        ],
        "answer": 1
    },
    {
        "question": "What is 75% of 240?",
        "options": [
            "160",
            "180",
            "200",
            "220"
        ],
        "answer": 1
    },
    {
        "question": "What is 80% of 125?",
        "options": [
            "90",
            "100",
            "110",
            "120"
        ],
        "answer": 1
    },
    {
        "question": "What is 90% of 360?",
        "options": [
            "300",
            "324",
            "340",
            "360"
        ],
        "answer": 1
    },
    {
        "question": "If 25% of a number is 50, what is the number?",
        "options": [
            "150",
            "200",
            "250",
            "300"
        ],
        "answer": 1
    },
    {
        "question": "If 40% of a number is 120, what is the number?",
        "options": [
            "240",
            "280",
            "300",
            "320"
        ],
        "answer": 2
    },
    {
        "question": "If 60% of a number is 180, what is the number?",
        "options": [
            "240",
            "270",
            "300",
            "330"
        ],
        "answer": 2
    },
    {
        "question": "If 75% of a number is 225, what is the number?",
        "options": [
            "250",
            "275",
            "300",
            "325"
        ],
        "answer": 2
    },
    {
        "question": "If 20% of a number is 90, what is the number?",
        "options": [
            "400",
            "450",
            "500",
            "550"
        ],
        "answer": 1
    },
    {
        "question": "A student scores 360 out of 500. What is the percentage?",
        "options": [
            "68%",
            "70%",
            "72%",
            "75%"
        ],
        "answer": 2
    },
    {
        "question": "A student scores 420 out of 600. What is the percentage?",
        "options": [
            "65%",
            "70%",
            "75%",
            "80%"
        ],
        "answer": 1
    },
    {
        "question": "A student scores 455 out of 700. What is the percentage?",
        "options": [
            "60%",
            "65%",
            "70%",
            "75%"
        ],
        "answer": 1
    },
    {
        "question": "A class has 40 students and 30 are present. What percentage is present?",
        "options": [
            "70%",
            "75%",
            "80%",
            "85%"
        ],
        "answer": 1
    },
    {
        "question": "Out of 80 questions, a student answers 64 correctly. What is the accuracy?",
        "options": [
            "75%",
            "80%",
            "85%",
            "90%"
        ],
        "answer": 1
    },
    {
        "question": "Convert 0.35 into a percentage.",
        "options": [
            "3.5%",
            "35%",
            "350%",
            "0.35%"
        ],
        "answer": 1
    },
    {
        "question": "Convert 0.625 into a percentage.",
        "options": [
            "6.25%",
            "62.5%",
            "625%",
            "0.625%"
        ],
        "answer": 1
    },
    {
        "question": "Convert 3/5 into a percentage.",
        "options": [
            "40%",
            "50%",
            "60%",
            "75%"
        ],
        "answer": 2
    },
    {
        "question": "Convert 7/8 into a percentage.",
        "options": [
            "75%",
            "80%",
            "87.5%",
            "90%"
        ],
        "answer": 2
    },
    {
        "question": "25% is equal to which fraction?",
        "options": [
            "1/2",
            "1/3",
            "1/4",
            "1/5"
        ],
        "answer": 2
    },
    {
        "question": "A price of ₹800 is increased by 15%. What is the new price?",
        "options": [
            "₹900",
            "₹920",
            "₹940",
            "₹960"
        ],
        "answer": 1
    },
    {
        "question": "A price of ₹1,200 is reduced by 20%. What is the new price?",
        "options": [
            "₹920",
            "₹960",
            "₹980",
            "₹1,000"
        ],
        "answer": 1
    },
    {
        "question": "A salary of ₹25,000 is increased by 12%. What is the new salary?",
        "options": [
            "₹27,500",
            "₹28,000",
            "₹28,500",
            "₹29,000"
        ],
        "answer": 1
    },
    {
        "question": "A salary of ₹40,000 is reduced by 15%. What is the new salary?",
        "options": [
            "₹32,000",
            "₹34,000",
            "₹35,000",
            "₹36,000"
        ],
        "answer": 1
    },
    {
        "question": "A number increases from 200 to 260. What is the percentage increase?",
        "options": [
            "20%",
            "25%",
            "30%",
            "35%"
        ],
        "answer": 2
    },
    {
        "question": "A number decreases from 500 to 425. What is the percentage decrease?",
        "options": [
            "10%",
            "12%",
            "15%",
            "18%"
        ],
        "answer": 2
    },
    {
        "question": "A number increases from 80 to 100. What is the percentage increase?",
        "options": [
            "20%",
            "25%",
            "30%",
            "35%"
        ],
        "answer": 1
    },
    {
        "question": "A number decreases from 600 to 510. What is the percentage decrease?",
        "options": [
            "10%",
            "12%",
            "15%",
            "18%"
        ],
        "answer": 2
    },
    {
        "question": "After a 20% increase, a number becomes 360. Find the original number.",
        "options": [
            "280",
            "300",
            "320",
            "340"
        ],
        "answer": 1
    },
    {
        "question": "After a 25% decrease, a number becomes 300. Find the original number.",
        "options": [
            "350",
            "375",
            "400",
            "425"
        ],
        "answer": 2
    },
    {
        "question": "After a 10% increase, a number becomes 550. Find the original number.",
        "options": [
            "450",
            "500",
            "525",
            "550"
        ],
        "answer": 1
    },
    {
        "question": "After a 20% decrease, a number becomes 640. Find the original number.",
        "options": [
            "700",
            "750",
            "800",
            "850"
        ],
        "answer": 2
    },
    {
        "question": "A product marked ₹2,000 is sold at a 15% discount. Find the selling price.",
        "options": [
            "₹1,650",
            "₹1,700",
            "₹1,750",
            "₹1,800"
        ],
        "answer": 1
    },
    {
        "question": "A product marked ₹2,500 is sold at a 12% discount. Find the selling price.",
        "options": [
            "₹2,100",
            "₹2,150",
            "₹2,200",
            "₹2,250"
        ],
        "answer": 2
    },
    {
        "question": "A student improves from 60 marks to 75 marks. Find the percentage increase.",
        "options": [
            "20%",
            "25%",
            "30%",
            "35%"
        ],
        "answer": 1
    },
    {
        "question": "A company's employees increase from 800 to 920. Find the percentage increase.",
        "options": [
            "10%",
            "12%",
            "15%",
            "18%"
        ],
        "answer": 2
    },
    {
        "question": "A population of 50,000 increases by 8%. What is the new population?",
        "options": [
            "52,000",
            "53,000",
            "54,000",
            "55,000"
        ],
        "answer": 2
    },
    {
        "question": "A population of 80,000 decreases by 12.5%. What is the new population?",
        "options": [
            "68,000",
            "70,000",
            "72,000",
            "75,000"
        ],
        "answer": 1
    },
    {
        "question": "A test has 120 questions. A student answers 90 correctly. What is the success percentage?",
        "options": [
            "70%",
            "72.5%",
            "75%",
            "80%"
        ],
        "answer": 2
    },
    {
        "question": "A candidate needs 40% to pass an exam of 500 marks. What is the passing mark?",
        "options": [
            "180",
            "200",
            "220",
            "250"
        ],
        "answer": 1
    },
    {
        "question": "A candidate scores 315 out of 450. What percentage did the candidate score?",
        "options": [
            "65%",
            "70%",
            "75%",
            "80%"
        ],
        "answer": 1
    },
    {
        "question": "A number is 20% more than 250. Find the number.",
        "options": [
            "275",
            "290",
            "300",
            "320"
        ],
        "answer": 2
    },
    {
        "question": "A number is 25% less than 400. Find the number.",
        "options": [
            "280",
            "300",
            "320",
            "350"
        ],
        "answer": 1
    },
    {
        "question": "If A is 30% of B and B = 500, find A.",
        "options": [
            "120",
            "150",
            "180",
            "200"
        ],
        "answer": 1
    },
    {
        "question": "If 35% of a number is 140, find the number.",
        "options": [
            "350",
            "400",
            "450",
            "500"
        ],
        "answer": 1
    },
    {
        "question": "If 18% of a number is 72, find the number.",
        "options": [
            "300",
            "350",
            "400",
            "450"
        ],
        "answer": 2
    },
    {
        "question": "What is 16 2/3% of 600?",
        "options": [
            "80",
            "90",
            "100",
            "120"
        ],
        "answer": 2
    },
    {
        "question": "What is 37.5% of 240?",
        "options": [
            "80",
            "90",
            "100",
            "110"
        ],
        "answer": 1
    },
    {
        "question": "What is 62.5% of 160?",
        "options": [
            "90",
            "100",
            "110",
            "120"
        ],
        "answer": 1
    },
    {
        "question": "A shop gives 10% discount on ₹900. How much does the customer pay?",
        "options": [
            "₹800",
            "₹810",
            "₹820",
            "₹850"
        ],
        "answer": 1
    },
    {
        "question": "A number is increased by 50% from 240. What is the new number?",
        "options": [
            "300",
            "340",
            "360",
            "380"
        ],
        "answer": 2
    },
    {
        "question": "A number is reduced by 30% from 700. What is the new number?",
        "options": [
            "450",
            "490",
            "510",
            "550"
        ],
        "answer": 1
    },
    {
        "question": "A number is increased by 20% and then decreased by 20%. What is the overall change?",
        "options": [
            "No change",
            "2% decrease",
            "4% decrease",
            "4% increase"
        ],
        "answer": 2
    },
    {
        "question": "A price is increased by 25% and then increased by 20%. What is the total percentage increase?",
        "options": [
            "40%",
            "45%",
            "50%",
            "55%"
        ],
        "answer": 2
    },
    {
        "question": "A price is decreased by 10% and then decreased by 20%. What is the total percentage decrease?",
        "options": [
            "28%",
            "30%",
            "32%",
            "35%"
        ],
        "answer": 0
    },
    {
        "question": "A salary is increased by 10% and then by 20%. What is the total percentage increase?",
        "options": [
            "28%",
            "30%",
            "32%",
            "35%"
        ],
        "answer": 2
    },
    {
        "question": "A number is decreased by 20% and then increased by 25%. What is the overall change?",
        "options": [
            "No change",
            "5% increase",
            "5% decrease",
            "10% increase"
        ],
        "answer": 0
    },
    {
        "question": "A value increases by 40% and then decreases by 25%. What is the overall change?",
        "options": [
            "5% increase",
            "5% decrease",
            "10% increase",
            "No change"
        ],
        "answer": 0
    },
    {
        "question": "A number is increased by 30% and then decreased by 30%. What is the overall change?",
        "options": [
            "9% decrease",
            "9% increase",
            "No change",
            "6% decrease"
        ],
        "answer": 0
    },
    {
        "question": "A price is reduced by 20%. By what percentage must it be increased to return to the original price?",
        "options": [
            "20%",
            "25%",
            "30%",
            "33 1/3%"
        ],
        "answer": 1
    },
    {
        "question": "A price is increased by 25%. By what percentage must it be reduced to return to the original price?",
        "options": [
            "15%",
            "20%",
            "25%",
            "30%"
        ],
        "answer": 1
    },
    {
        "question": "A is 25% more than B. B is what percent less than A?",
        "options": [
            "15%",
            "20%",
            "25%",
            "30%"
        ],
        "answer": 1
    },
    {
        "question": "A is 20% less than B. B is what percent more than A?",
        "options": [
            "20%",
            "25%",
            "30%",
            "40%"
        ],
        "answer": 1
    },
    {
        "question": "A number is 40% more than another. The smaller number is what percentage of the larger?",
        "options": [
            "60%",
            "66 2/3%",
            "70%",
            "71.43%"
        ],
        "answer": 3
    },
    {
        "question": "A number is 50% more than another. The smaller number is what percent less than the larger?",
        "options": [
            "25%",
            "33 1/3%",
            "40%",
            "50%"
        ],
        "answer": 1
    },
    {
        "question": "The population of a town increases by 10% in one year and 20% in the next. If the initial population is 50,000, find the final population.",
        "options": [
            "60,000",
            "64,000",
            "66,000",
            "70,000"
        ],
        "answer": 2
    },
    {
        "question": "A machine's value decreases by 10% each year. If its value is ₹1,00,000 now, what is its value after 2 years?",
        "options": [
            "₹80,000",
            "₹81,000",
            "₹82,000",
            "₹90,000"
        ],
        "answer": 1
    },
    {
        "question": "A student's marks increase from 400 to 460. What percentage increase is needed? If the target is then increased by another 10%, what is the final target?",
        "options": [
            "506",
            "500",
            "510",
            "516"
        ],
        "answer": 0
    },
    {
        "question": "A person spends 70% of income. If income is ₹40,000, what percentage of income is saved and how much is saved?",
        "options": [
            "20%, ₹8,000",
            "30%, ₹12,000",
            "30%, ₹14,000",
            "35%, ₹14,000"
        ],
        "answer": 1
    },
    {
        "question": "In an exam, 30% students fail. If 420 students pass, how many students appeared?",
        "options": [
            "500",
            "550",
            "600",
            "700"
        ],
        "answer": 2
    },
    {
        "question": "In a class, 40% are girls. If there are 240 boys, find total students.",
        "options": [
            "360",
            "400",
            "420",
            "480"
        ],
        "answer": 1
    },
    {
        "question": "A number is increased by 15% and becomes 460. Find the original number.",
        "options": [
            "380",
            "400",
            "420",
            "440"
        ],
        "answer": 1
    },
    {
        "question": "A number is decreased by 12.5% and becomes 350. Find the original number.",
        "options": [
            "380",
            "400",
            "420",
            "450"
        ],
        "answer": 1
    },
    {
        "question": "A product is discounted by 20% and then by 10%. What single discount is equivalent?",
        "options": [
            "26%",
            "28%",
            "30%",
            "32%"
        ],
        "answer": 1
    },
    {
        "question": "A product is increased by 20% and then discounted by 10%. What is the overall change?",
        "options": [
            "8% increase",
            "10% increase",
            "8% decrease",
            "2% increase"
        ],
        "answer": 0
    },
    {
        "question": "A value is decreased by 25% and then increased by 40%. What is the overall change?",
        "options": [
            "5% increase",
            "5% decrease",
            "10% increase",
            "15% increase"
        ],
        "answer": 0
    },
    {
        "question": "A company's revenue rises from ₹8 lakh to ₹10 lakh. What is the percentage increase?",
        "options": [
            "20%",
            "22.5%",
            "25%",
            "30%"
        ],
        "answer": 2
    },
    {
        "question": "An item costs ₹1,500. Its price is increased by 20%, then a 20% discount is given. What is the final price?",
        "options": [
            "₹1,440",
            "₹1,500",
            "₹1,520",
            "₹1,560"
        ],
        "answer": 0
    },
    {
        "question": "A number is 25% of another number. The larger number is what percent of the smaller?",
        "options": [
            "300%",
            "350%",
            "400%",
            "425%"
        ],
        "answer": 2
    },
    {
        "question": "If 40% of A = 60% of B, then A:B is?",
        "options": [
            "2:3",
            "3:2",
            "4:3",
            "3:4"
        ],
        "answer": 1
    },
    {
        "question": "If 25% of A = 20% of B, then A:B is?",
        "options": [
            "4:5",
            "5:4",
            "1:1",
            "5:6"
        ],
        "answer": 0
    },
    {
        "question": "If 30% of A = 45% of B, then A:B is?",
        "options": [
            "2:3",
            "3:2",
            "3:4",
            "4:3"
        ],
        "answer": 1
    },
    {
        "question": "A candidate gets 20% more marks than another candidate. If the lower score is 250, find the higher score.",
        "options": [
            "275",
            "290",
            "300",
            "320"
        ],
        "answer": 2
    },
    {
        "question": "A candidate gets 20% fewer marks than another candidate. If the higher score is 300, find the lower score.",
        "options": [
            "220",
            "230",
            "240",
            "250"
        ],
        "answer": 2
    },
    {
        "question": "A number is first increased by 10% and then decreased by 5%. What is the overall percentage change?",
        "options": [
            "4.5% increase",
            "5% increase",
            "5.5% increase",
            "4.5% decrease"
        ],
        "answer": 0
    }
];
