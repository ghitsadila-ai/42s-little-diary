
// ==========================================
// 42'S LITTLE DIARY
// MISSION 1, 2, 3 & 4
// ==========================================

const missionTitle = document.getElementById("missionTitle");
const missionDescription = document.getElementById("missionDescription");
const questionText = document.getElementById("questionText");
const answerOptions = document.getElementById("answerOptions");
const questionProgress = document.getElementById("questionProgress");
const nextQuestion = document.getElementById("nextQuestion");
const backToMissions = document.getElementById("backToMissions");

const missionNumber = localStorage.getItem("currentMission");

// ==========================================
// QUESTION BANK
// ==========================================

const missionData = {

    // MISSION 1: TWS KNOWLEDGE STATION

    "1": {
        title: "TWS Knowledge Station",
        description: "How well do you know TWS?",

        questions: [
            {
                question: "What is the official debut song of TWS?",
                options: ["plot twist", "Oh Mymy : 7s", "BFF", "Unplugged Boy"],
                answer: "plot twist"
            },
            {
                question: "How many members are there in TWS?",
                options: ["Five", "Six", "Seven", "Eight"],
                answer: "Six"
            },
            {
                question: "What does TWS stand for?",
                options: [
                    "Twenty Four Seven With Us",
                    "Together With Stars",
                    "Twenty Seven With Stars",
                    "Tomorrow With Someone"
                ],
                answer: "Twenty Four Seven With Us"
            },
            {
                question: "What is the official fandom name of TWS?",
                options: ["42", "CARAT", "MOA", "ONEDOOR"],
                answer: "42"
            },
            {
                question: "Which company manages TWS?",
                options: [
                    "PLEDIS Entertainment",
                    "JYP Entertainment",
                    "SM Entertainment",
                    "YG Entertainment"
                ],
                answer: "PLEDIS Entertainment"
            },
            {
                question: "What year did TWS make their official debut?",
                options: ["2022", "2023", "2024", "2025"],
                answer: "2024"
            },
            {
                question: "Which of these is a member of TWS?",
                options: ["Shinyu", "Soobin", "Sunghoon", "Anton"],
                answer: "Shinyu"
            },
            {
                question: "Which of these is NOT a TWS member?",
                options: ["Dohoon", "Youngjae", "Jihoon", "Yeonjun"],
                answer: "Yeonjun"
            },
            {
                question: "What is the name of TWS's debut mini album?",
                options: [
                    "Sparkling Blue",
                    "Summer Beat!",
                    "Last Bell",
                    "TRY WITH US"
                ],
                answer: "Sparkling Blue"
            },
            {
                question: "Which member is known by the name Kyungmin?",
                options: ["Kyungmin", "Hanjin", "Youngjae", "Jihoon"],
                answer: "Kyungmin"
            },
            {
                question: "Which member is the leader of TWS?",
                options: ["Shinyu", "Dohoon", "Jihoon", "Youngjae"],
                answer: "Shinyu"
            },
            {
                question: "Which member's name is Hanjin?",
                options: ["Hanjin", "Shinyu", "Dohoon", "Kyungmin"],
                answer: "Hanjin"
            },
            {
                question: "Which album contains the song 'plot twist'?",
                options: [
                    "Sparkling Blue",
                    "Summer Beat!",
                    "Last Bell",
                    "play hard"
                ],
                answer: "Sparkling Blue"
            },
            {
                question: "Which member is the youngest in TWS?",
                options: ["Kyungmin", "Hanjin", "Jihoon", "Youngjae"],
                answer: "Kyungmin"
            },
            {
                question: "What is TWS's fandom name?",
                options: ["42", "TWS Together", "Blue Stars", "Twenty Four"],
                answer: "42"
            }
        ]
    },

    // MISSION 2: MELODY TOWN

    "2": {
        title: "Melody Town",
        description: "Can you recognize TWS songs and albums?",

        questions: [
            {
                question: "Which song marked TWS's official debut?",
                options: ["BFF", "plot twist", "First Hooky", "Unplugged Boy"],
                answer: "plot twist"
            },
            {
                question: "Which song is the title track of SUMMER BEAT!?",
                options: [
                    "hey! hey!",
                    "Double Take",
                    "If I'm S, Can You Be My N?",
                    "Keep on"
                ],
                answer: "If I'm S, Can You Be My N?"
            },
            {
                question: "Which song belongs to the album Sparkling Blue?",
                options: ["BFF", "Fire Confetti", "YOU+ME=7942", "Last Festival"],
                answer: "BFF"
            },
            {
                question: "Which song was released before TWS's official debut?",
                options: ["plot twist", "Oh Mymy : 7s", "BFF", "First Hooky"],
                answer: "Oh Mymy : 7s"
            },
            {
                question: "What is the title track of Last Bell?",
                options: ["Comma,", "You, You", "Last Festival", "Double Take"],
                answer: "Last Festival"
            },
            {
                question: "Which song is included in TRY WITH US?",
                options: ["Freestyle", "BFF", "First Hooky", "Last Festival"],
                answer: "Freestyle"
            },
            {
                question: "Which song appears in SUMMER BEAT!?",
                options: ["Comma,", "Last Festival", "YOU+ME=7942", "plot twist"],
                answer: "YOU+ME=7942"
            },
            {
                question: "What is the title track of the album play hard?",
                options: ["OVERDRIVE", "Countdown!", "Last Festival", "plot twist"],
                answer: "OVERDRIVE"
            },
            {
                question: "Which song belongs to Last Bell?",
                options: ["BFF", "Comma,", "Freestyle", "Oh Mymy : 7s"],
                answer: "Comma,"
            },
            {
                question: "Which song is included in Sparkling Blue?",
                options: ["Countdown!", "First Hooky", "OVERDRIVE", "Last Festival"],
                answer: "First Hooky"
            },
            {
                question: "What is the title track of TRY WITH US?",
                options: ["Freestyle", "Countdown!", "OVERDRIVE", "Last Festival"],
                answer: "Countdown!"
            },
            {
                question: "Which song is NOT included in SUMMER BEAT!?",
                options: [
                    "If I'm S, Can You Be My N?",
                    "hey! hey!",
                    "YOU+ME=7942",
                    "Last Festival"
                ],
                answer: "Last Festival"
            },
            {
                question: "Which song is included in the single album TO US?",
                options: ["WE UP", "plot twist", "BFF", "OVERDRIVE"],
                answer: "WE UP"
            },
            {
                question: "Which of these is a TWS Japanese release?",
                options: [
                    "はじめまして (Hajimemashite)",
                    "Last Festival",
                    "Freestyle",
                    "BFF"
                ],
                answer: "はじめまして (Hajimemashite)"
            },
            {
                question: "What is the title track of NO TRAGEDY?",
                options: ["OVERDRIVE", "You, You", "Countdown!", "Last Festival"],
                answer: "You, You"
            }
        ]
    },

    // MISSION 3: MEMBER MYSTERY ISLAND

    "3": {
        title: "Member Mystery Island",
        description: "Remember those little moments from TWS:CLUB?",

        questions: [
            {
                question: "In the dorm-life episode, which member danced alone in an empty room without music?",
                options: ["Shinyu", "Dohoon", "Youngjae", "Hanjin"],
                answer: "Dohoon"
            },
            {
                question: "Which two members had a spontaneous mango mukbang at the sink?",
                options: [
                    "Shinyu & Dohoon",
                    "Youngjae & Jihoon",
                    "Hanjin & Kyungmin",
                    "Dohoon & Kyungmin"
                ],
                answer: "Youngjae & Jihoon"
            },
            {
                question: "Who was busy opening delivery packages during the dorm visit?",
                options: ["Shinyu", "Hanjin", "Jihoon", "Kyungmin"],
                answer: "Hanjin"
            },
            {
                question: "Which member prepared fruit for the filming crew?",
                options: ["Youngjae", "Dohoon", "Kyungmin", "Shinyu"],
                answer: "Kyungmin"
            },
            {
                question: "Who stayed calm while the other members played pranks?",
                options: ["Shinyu", "Jihoon", "Hanjin", "Youngjae"],
                answer: "Shinyu"
            },
            {
                question: "Who cooked a beef and ramen dinner during the dorm-life episode?",
                options: ["Dohoon", "Shinyu", "Hanjin", "Jihoon"],
                answer: "Shinyu"
            },
            {
                question: "Which member bought alcohol for the first time as a legal adult?",
                options: ["Youngjae", "Hanjin", "Kyungmin", "Jihoon"],
                answer: "Kyungmin"
            },
            {
                question: "At Haidilao, whose dipping sauce recipe became the main attraction?",
                options: ["Shinyu", "Hanjin", "Dohoon", "Youngjae"],
                answer: "Hanjin"
            },
            {
                question: "Which member experimented with his own hot pot dipping sauce?",
                options: ["Jihoon", "Kyungmin", "Shinyu", "Dohoon"],
                answer: "Jihoon"
            },
            {
                question: "Who compared Hanjin's sauce to MSG because it made everything taste better?",
                options: ["Dohoon", "Youngjae", "Kyungmin", "Shinyu"],
                answer: "Kyungmin"
            },
            {
                question: "For which member did Jihoon prepare a special dipping sauce?",
                options: ["Hanjin", "Shinyu", "Youngjae", "Dohoon"],
                answer: "Shinyu"
            },
            {
                question: "Which member joked about losing his voice after singing 'Amor Fati' at karaoke?",
                options: ["Kyungmin", "Jihoon", "Hanjin", "Youngjae"],
                answer: "Kyungmin"
            },
            {
                question: "Which restaurant did the members visit for their hot pot outing?",
                options: ["Haidilao", "Sukiya", "Kyochon", "Myeongdong Kyoja"],
                answer: "Haidilao"
            },
            {
                question: "What famous food performance did the members watch at the restaurant?",
                options: [
                    "Cheese stretching",
                    "Hand-pulled noodles",
                    "Flambé dessert",
                    "Ice cream rolling"
                ],
                answer: "Hand-pulled noodles"
            },
            {
                question: "Which ingredient was included in Hanjin's hot pot sauce recipe?",
                options: [
                    "Peanut sauce",
                    "Strawberry jam",
                    "Chocolate syrup",
                    "Maple syrup"
                ],
                answer: "Peanut sauce"
            }
        ]
    }
};


// ==========================================
// GAME VARIABLES
// ==========================================

let questions = [];
let currentQuestion = 0;
let selectedAnswer = null;
let score = 0;
let playerAnswers = [];

const gameKey = "mission" + missionNumber + "GameState";
const completedKey = "completedMissions";
const stampsKey = "collectedStamps";


// ==========================================
// SHUFFLE FUNCTION
// ==========================================

function shuffleArray(array) {
    const shuffled = [...array];

    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));

        [shuffled[i], shuffled[j]] =
        [shuffled[j], shuffled[i]];
    }

    return shuffled;
}


// ==========================================
// START MISSION
// ==========================================

function startMission() {

    const data = missionData[missionNumber];

    missionTitle.textContent = data.title;
    missionDescription.textContent = data.description;

    const completed = JSON.parse(
        localStorage.getItem(completedKey) || "[]"
    );

    if (completed.includes(missionNumber)) {
        showAlreadyCompleted();
        return;
    }

    const savedGame = localStorage.getItem(gameKey);

    if (savedGame) {
        const game = JSON.parse(savedGame);

        questions = game.questions;
        currentQuestion = game.currentQuestion;
        score = game.score;
        playerAnswers = game.playerAnswers || [];

        showQuestion();
        return;
    }

    // Pilih 5 soal secara acak dari 15 soal
    const selectedQuestions = shuffleArray(data.questions).slice(0, 5);

    // Acak pilihan jawaban
    questions = selectedQuestions.map(function(question) {
        return {
            question: question.question,
            options: shuffleArray(question.options),
            answer: question.answer
        };
    });

    currentQuestion = 0;
    score = 0;
    playerAnswers = [];

    saveGame();
    showQuestion();
}


// ==========================================
// SAVE GAME
// ==========================================

function saveGame() {

    const game = {
        questions: questions,
        currentQuestion: currentQuestion,
        score: score,
        playerAnswers: playerAnswers
    };

    localStorage.setItem(gameKey, JSON.stringify(game));
}


// ==========================================
// SHOW QUESTION
// ==========================================

function showQuestion() {

    if (currentQuestion >= questions.length) {
        finishMission();
        return;
    }

    selectedAnswer = playerAnswers[currentQuestion] || null;

    const question = questions[currentQuestion];

    questionText.textContent = question.question;

    questionProgress.textContent =
        "QUESTION " + (currentQuestion + 1) +
        " OF " + questions.length;

    answerOptions.innerHTML = "";

    question.options.forEach(function(option) {

        const button = document.createElement("button");

        button.textContent = option;
        button.className = "answer-option";
        button.type = "button";

        button.style.display = "block";
        button.style.width = "100%";
        button.style.padding = "15px";
        button.style.margin = "10px 0";
        button.style.cursor = "pointer";

        if (selectedAnswer === option) {
            button.style.background = "#dcecf5";
            button.style.borderColor = "#527b9b";
        }

        button.addEventListener("click", function() {
            chooseAnswer(option);
        });

        answerOptions.appendChild(button);
    });

    nextQuestion.disabled = !selectedAnswer;

    nextQuestion.textContent =
        currentQuestion === questions.length - 1
        ? "FINISH MISSION ♡"
        : "NEXT QUESTION →";
}


// ==========================================
// CHOOSE ANSWER
// ==========================================

function chooseAnswer(option) {

    selectedAnswer = option;
    playerAnswers[currentQuestion] = option;

    const buttons = answerOptions.querySelectorAll(".answer-option");

    buttons.forEach(function(button) {

        button.style.background = "#ffffff";
        button.style.borderColor = "#d6e5ee";

        if (button.textContent === option) {
            button.style.background = "#dcecf5";
            button.style.borderColor = "#527b9b";
        }
    });

    nextQuestion.disabled = false;

    saveGame();
}


// ==========================================
// NEXT QUESTION
// ==========================================

nextQuestion.addEventListener("click", function() {

    // Letter Station punya fungsi tombol sendiri
    if (missionNumber === "4") return;

    if (!selectedAnswer) {
        alert("Please choose your answer first!");
        return;
    }

    const correctAnswer = questions[currentQuestion].answer;

    if (selectedAnswer === correctAnswer) {
        score += 20;
    }

    currentQuestion++;
    selectedAnswer = null;

    saveGame();

    if (currentQuestion >= questions.length) {
        finishMission();
    } else {
        showQuestion();
    }
});


// ==========================================
// FINISH QUIZ MISSION
// ==========================================

function finishMission() {

    localStorage.removeItem(gameKey);

    const completed = JSON.parse(
        localStorage.getItem(completedKey) || "[]"
    );

    if (!completed.includes(missionNumber)) {
        completed.push(missionNumber);
    }

    localStorage.setItem(
        completedKey,
        JSON.stringify(completed)
    );

    const stamps = JSON.parse(
        localStorage.getItem(stampsKey) || "[]"
    );

    if (!stamps.includes(missionNumber)) {
        stamps.push(missionNumber);
    }

    localStorage.setItem(
        stampsKey,
        JSON.stringify(stamps)
    );

    questionText.textContent = "MISSION COMPLETED! ♡";

    answerOptions.innerHTML = `
        <h2>${score} / 100</h2>
        <p>You did it! Your journey continues.</p>
        <p>One new stamp has been added to your passport!</p>
        <div style="font-size:50px; margin:20px;">✦</div>
    `;

    questionProgress.textContent =
        "MISSION " + missionNumber + " COMPLETED";

    nextQuestion.style.display = "none";

    backToMissions.textContent =
        "BACK TO DESTINATIONS →";
}


// ==========================================
// ALREADY COMPLETED
// ==========================================

function showAlreadyCompleted() {

    questionText.textContent =
        "YOU'VE ALREADY COMPLETED THIS MISSION!";

    answerOptions.innerHTML = `
        <div style="font-size:50px; margin:20px;">✦</div>
        <p>Your stamp is already in your passport.</p>
        <p>Thank you for completing this little journey!</p>
    `;

    questionProgress.textContent = "MISSION COMPLETED";

    nextQuestion.style.display = "none";

    backToMissions.textContent =
        "BACK TO DESTINATIONS →";
}


// ==========================================
// LETTER STATION: HELPER
// ==========================================

function escapeHTML(value) {
    return String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}


// ==========================================
// MISSION 4: LETTER STATION
// ==========================================

function startLetterMission() {

    missionTitle.textContent = "Letter Station";

    missionDescription.textContent =
        "Leave a little wish for TWS. It will appear in your passport ♡";

    const completed = JSON.parse(
        localStorage.getItem("completedMissions") || "[]"
    );

    if (completed.includes("4")) {
        showLetterCompleted();
        return;
    }

    const savedLetter = localStorage.getItem("twsLetter") || "";

    questionProgress.textContent = "YOUR LITTLE MESSAGE ♡";

    questionText.textContent =
        "What would you like TWS to know? Write your wish or little message here.";

    answerOptions.innerHTML = `
        <div class="letter-paper">
            <p class="letter-greeting">
                Dear TWS,
            </p>

            <textarea
                id="letterInput"
                maxlength="1500"
                placeholder="To TWS, thank you for making my days brighter..."
            >${escapeHTML(savedLetter)}</textarea>

            <div class="letter-footer">
                <span id="letterCount">0 / 1500</span>
                <span>With love, from 42 ♡</span>
            </div>
        </div>
    `;

    const letterInput = document.getElementById("letterInput");
    const letterCount = document.getElementById("letterCount");

    letterCount.textContent =
        letterInput.value.length + " / 1500";

    letterInput.addEventListener("input", function() {

        letterCount.textContent =
            letterInput.value.length + " / 1500";

        localStorage.setItem("twsLetter", letterInput.value);
    });

    nextQuestion.style.display = "inline-block";
    nextQuestion.disabled = false;
    nextQuestion.textContent = "SEAL MY LETTER ♡";

    nextQuestion.onclick = function() {

        const letter = letterInput.value.trim();

        if (letter.length < 20) {
            alert("Write a little more before sealing your letter! ♡");
            return;
        }

        localStorage.setItem("twsLetter", letter);

        completeLetterMission();
    };
}


// ==========================================
// COMPLETE LETTER MISSION
// ==========================================

function completeLetterMission() {

    // Simpan status Mission 4
    const completed = JSON.parse(
        localStorage.getItem("completedMissions") || "[]"
    );

    if (!completed.includes("4")) {
        completed.push("4");
    }

    localStorage.setItem(
        "completedMissions",
        JSON.stringify(completed)
    );

    // Simpan stamp nomor 04
    const stamps = JSON.parse(
        localStorage.getItem("collectedStamps") || "[]"
    );

    if (!stamps.includes("4")) {
        stamps.push("4");
    }

    localStorage.setItem(
        "collectedStamps",
        JSON.stringify(stamps)
    );

    // Tampilkan konfirmasi surat berhasil disegel
    questionText.textContent = "YOUR LETTER HAS BEEN SEALED! ♡";

    answerOptions.innerHTML = `
        <div class="sealed-letter">
            <div class="envelope-icon">✉</div>
            <h2>Dear 42,</h2>
            <p>Your little wish has been saved for your passport.</p>
            <p>Thank you for sharing your love with TWS.</p>
            <div class="letter-stamp">✦ 42 ♡ TWS ✦</div>
            <p class="letter-signature">With love, always.</p>
        </div>
    `;

    questionProgress.textContent = "MISSION 04 COMPLETED";

    nextQuestion.style.display = "none";
    backToMissions.textContent = "BACK TO DESTINATIONS →";

    // Otomatis pindah ke koleksi stamp
    setTimeout(function() {
        window.location.href = "stamps.html";
    }, 1500);
}


// ==========================================
// LETTER ALREADY COMPLETED
// ==========================================

function showLetterCompleted() {

    questionText.textContent = "YOUR LETTER IS ALREADY SEALED! ♡";

    answerOptions.innerHTML = `
        <div class="sealed-letter">
            <div class="envelope-icon">✉</div>
            <h2>Thank you, 42!</h2>
            <p>Your letter is saved in your little diary and ready for your passport.</p>
            <div class="letter-stamp">✦ 42 ♡ TWS ✦</div>
        </div>
    `;

    questionProgress.textContent = "MISSION COMPLETED";

    nextQuestion.style.display = "none";
    backToMissions.textContent = "BACK TO DESTINATIONS →";
}


// ==========================================
// BACK TO MISSIONS
// ==========================================

backToMissions.addEventListener("click", function() {
    window.location.href = "missions.html";
});


// ==========================================
// RUN GAME
// ==========================================

if (!missionNumber || (!missionData[missionNumber] && missionNumber !== "4")) {

    questionText.textContent =
        "Mission not found. Please return to destinations.";

    answerOptions.innerHTML = "";
    nextQuestion.style.display = "none";

} else if (missionNumber === "4") {

    startLetterMission();

} else {

    nextQuestion.onclick = null;
    nextQuestion.style.display = "inline-block";

    startMission();
}
