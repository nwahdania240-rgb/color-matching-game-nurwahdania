// ======================================
// COLOR MATCHING GAME
// Nama: Nurwahdania
// Jumlah: 100 Warna
// ======================================


// DATA 100 WARNA
const colors = [
    ["Merah", "#FF0000"],
    ["Hijau", "#008000"],
    ["Biru", "#0000FF"],
    ["Kuning", "#FFFF00"],
    ["Oranye", "#FFA500"],
    ["Ungu", "#800080"],
    ["Merah Muda", "#FFC0CB"],
    ["Hitam", "#000000"],
    ["Putih", "#FFFFFF"],
    ["Cokelat", "#8B4513"],

    ["Abu-Abu", "#808080"],
    ["Emas", "#FFD700"],
    ["Perak", "#C0C0C0"],
    ["Toska", "#40E0D0"],
    ["Nila", "#4B0082"],
    ["Magenta", "#FF00FF"],
    ["Sian", "#00FFFF"],
    ["Koral", "#FF7F50"],
    ["Salmon", "#FA8072"],
    ["Lavender", "#E6E6FA"],

    ["Beige", "#F5F5DC"],
    ["Marun", "#800000"],
    ["Zaitun", "#808000"],
    ["Lime", "#00FF00"],
    ["Navy", "#000080"],
    ["Teal", "#008080"],
    ["Aqua", "#00FFFF"],
    ["Fuchsia", "#FF00FF"],
    ["Indigo", "#4B0082"],
    ["Violet", "#EE82EE"],

    ["Plum", "#DDA0DD"],
    ["Orchid", "#DA70D6"],
    ["Turquoise", "#40E0D0"],
    ["Khaki", "#F0E68C"],
    ["Ivory", "#FFFFF0"],
    ["Mint", "#98FF98"],
    ["Peach", "#FFE5B4"],
    ["Coral Pink", "#F88379"],
    ["Chocolate", "#D2691E"],
    ["Crimson", "#DC143C"],

    ["Scarlet", "#FF2400"],
    ["Burgundy", "#800020"],
    ["Ruby", "#E0115F"],
    ["Rose", "#FF007F"],
    ["Cerise", "#DE3163"],
    ["Salmon Pink", "#FF91A4"],
    ["Hot Pink", "#FF69B4"],
    ["Deep Pink", "#FF1493"],
    ["Baby Pink", "#F4C2C2"],
    ["Dusty Rose", "#DCAE96"],

    ["Sky Blue", "#87CEEB"],
    ["Light Blue", "#ADD8E6"],
    ["Royal Blue", "#4169E1"],
    ["Steel Blue", "#4682B4"],
    ["Midnight Blue", "#191970"],
    ["Powder Blue", "#B0E0E6"],
    ["Azure", "#007FFF"],
    ["Cobalt", "#0047AB"],
    ["Cerulean", "#2A52BE"],
    ["Denim", "#1560BD"],

    ["Forest Green", "#228B22"],
    ["Sea Green", "#2E8B57"],
    ["Olive Drab", "#6B8E23"],
    ["Emerald", "#50C878"],
    ["Jade", "#00A86B"],
    ["Mint Green", "#AAF0D1"],
    ["Seafoam", "#93E9BE"],
    ["Pistachio", "#93C572"],
    ["Lime Green", "#32CD32"],
    ["Moss Green", "#8A9A5B"],

    ["Goldenrod", "#DAA520"],
    ["Mustard", "#FFDB58"],
    ["Amber", "#FFBF00"],
    ["Lemon", "#FFF700"],
    ["Canary Yellow", "#FFEF00"],
    ["Honey", "#FFC30B"],
    ["Apricot", "#FBCEB1"],
    ["Tangerine", "#F28500"],
    ["Pumpkin", "#FF7518"],
    ["Burnt Orange", "#CC5500"],

    ["Tan", "#D2B48C"],
    ["Sienna", "#A0522D"],
    ["Saddle Brown", "#8B4513"],
    ["Coffee", "#6F4E37"],
    ["Copper", "#B87333"],
    ["Bronze", "#CD7F32"],
    ["Wheat", "#F5DEB3"],
    ["Linen", "#FAF0E6"],
    ["Snow", "#FFFAFA"],
    ["Ghost White", "#F8F8FF"],

    ["Alice Blue", "#F0F8FF"],
    ["Antique White", "#FAEBD7"],
    ["Honeydew", "#F0FFF0"],
    ["Mint Cream", "#F5FFFA"],
    ["Sea Shell", "#FFF5EE"],
    ["Floral White", "#FFFAF0"],
    ["Old Lace", "#FDF5E6"],
    ["Misty Rose", "#FFE4E1"],
    ["Thistle", "#D8BFD8"],
    ["Periwinkle", "#CCCCFF"]
];


// VARIABEL PERMAINAN
let questions = [];
let currentQuestion = 0;
let score = 0;
let correct = 0;
let wrong = 0;
let timeLeft = 15;
let timerInterval = null;
let answered = false;


// MENGATUR HALAMAN
function showScreen(screenId) {

    document.querySelectorAll(".screen").forEach(screen => {
        screen.classList.remove("active");
    });

    document.getElementById(screenId).classList.add("active");
}


function showHome() {
    clearInterval(timerInterval);
    showScreen("home");
}


function showInstructions() {
    showScreen("instruction");
}


// MENGACAK ARRAY
function shuffle(array) {

    let result = [...array];

    for (let i = result.length - 1; i > 0; i--) {

        let j = Math.floor(Math.random() * (i + 1));

        [result[i], result[j]] = [result[j], result[i]];
    }

    return result;
}


// MEMULAI GAME
function startGame() {

    clearInterval(timerInterval);

    questions = shuffle(colors);

    currentQuestion = 0;
    score = 0;
    correct = 0;
    wrong = 0;

    showScreen("game");

    loadQuestion();
}


// MENAMPILKAN SOAL
function loadQuestion() {

    if (currentQuestion >= questions.length) {
        finishGame();
        return;
    }

    answered = false;
    timeLeft = 15;

    const currentColor = questions[currentQuestion];

    document.getElementById("score").textContent = score;

    document.getElementById("questionNumber").textContent =
        `${currentQuestion + 1}/100`;

    document.getElementById("timer").textContent = timeLeft;

    document.getElementById("progressBar").style.width =
        `${(currentQuestion / 100) * 100}%`;

    document.getElementById("colorBox").style.backgroundColor =
        currentColor[1];

    document.getElementById("feedback").textContent =
        "Pilih nama warna yang benar!";

    document.getElementById("feedback").style.color = "#805ad5";

    document.getElementById("nextBtn").classList.add("hidden");

    // Membuat 4 pilihan jawaban
    let options = [currentColor];

    let otherColors = colors.filter(color =>
        color[0] !== currentColor[0]
    );

    otherColors = shuffle(otherColors);

    options.push(...otherColors.slice(0, 3));

    options = shuffle(options);

    const buttons = document.querySelectorAll(".answer-btn");

    buttons.forEach((button, index) => {

        button.textContent = options[index][0];

        button.disabled = false;

        button.className = "answer-btn";

        button.onclick = () => {
            checkAnswer(button, options[index], currentColor);
        };

    });

    startTimer();
}


// TIMER
function startTimer() {

    clearInterval(timerInterval);

    timerInterval = setInterval(() => {

        timeLeft--;

        document.getElementById("timer").textContent = timeLeft;

        if (timeLeft <= 0) {

            clearInterval(timerInterval);

            if (!answered) {
                timeOut();
            }

        }

    }, 1000);
}


// MEMERIKSA JAWABAN
function checkAnswer(button, selected, correctColor) {

    if (answered) return;

    answered = true;

    clearInterval(timerInterval);

    const buttons = document.querySelectorAll(".answer-btn");

    buttons.forEach(btn => {
        btn.disabled = true;

        if (btn.textContent === correctColor[0]) {
            btn.classList.add("correct");
        }
    });

    if (selected[0] === correctColor[0]) {

        score += 10;
        correct++;

        document.getElementById("feedback").textContent =
            "✓ BENAR! Hebat sekali! +10 poin";

        document.getElementById("feedback").style.color =
            "#059669";

    } else {

        wrong++;

        button.classList.add("wrong");

        document.getElementById("feedback").textContent =
            "✗ SALAH! Jawaban benar: " + correctColor[0];

        document.getElementById("feedback").style.color =
            "#dc2626";
    }

    document.getElementById("score").textContent = score;

    showNextButton();
}


// JIKA WAKTU HABIS
function timeOut() {

    if (answered) return;

    answered = true;

    wrong++;

    const buttons = document.querySelectorAll(".answer-btn");

    const correctColor = questions[currentQuestion];

    buttons.forEach(button => {

        button.disabled = true;

        if (button.textContent === correctColor[0]) {
            button.classList.add("correct");
        }

    });

    document.getElementById("feedback").textContent =
        "⏰ Waktu habis! Jawaban: " + correctColor[0];

    document.getElementById("feedback").style.color =
        "#dc2626";

    showNextButton();
}


// TOMBOL SOAL BERIKUTNYA
function showNextButton() {

    const nextBtn = document.getElementById("nextBtn");

    nextBtn.textContent =
        currentQuestion === 99
        ? "LIHAT HASIL AKHIR 🏆"
        : "SOAL BERIKUTNYA →";

    nextBtn.classList.remove("hidden");
}


// PINDAH KE SOAL SELANJUTNYA
function nextQuestion() {

    currentQuestion++;

    loadQuestion();
}


// HASIL AKHIR
function finishGame() {

    clearInterval(timerInterval);

    showScreen("result");

    const accuracy = Math.round((correct / 100) * 100);

    document.getElementById("finalScore").textContent =
        score;

    document.getElementById("correctAnswers").textContent =
        correct;

    document.getElementById("wrongAnswers").textContent =
        wrong;

    document.getElementById("accuracy").textContent =
        accuracy + "%";

    document.getElementById("progressBar").style.width =
        "100%";

    let message = "";

    if (accuracy >= 90) {
        message = "🏆 Excellent! Kamu luar biasa!";
    } else if (accuracy >= 75) {
        message = "🌟 Great Job! Pertahankan!";
    } else if (accuracy >= 50) {
        message = "👏 Good Work! Terus belajar!";
    } else {
        message = "💪 Tetap semangat! Coba lagi!";
    }

    document.getElementById("resultMessage").textContent =
        message;
}