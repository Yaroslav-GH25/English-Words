
// ==========================================
// ENGLISH WORDS — ОСНОВНАЯ ЛОГИКА
// ==========================================


// ==========================================
// 1. ПОЛУЧЕНИЕ HTML-ЭЛЕМЕНТОВ
// ==========================================

const menuScreen = document.querySelector(".menu-screen");
const gameScreen = document.querySelector(".game-screen");

const startButton = document.getElementById("startGame");
const backButton = document.getElementById("backToMenu");

const modeButtons = document.querySelectorAll(".mode");

const userName = document.getElementById("userName");

const englishWord = document.getElementById("englishWord");
const answerInput = document.getElementById("answer");
const checkButton = document.getElementById("checkAnswer");

const totalCardsElement = document.getElementById("totalCards");
const correctAnswersElement = document.getElementById("correctAnswers");

const progressFill = document.getElementById("progressFill");
const progressValue = document.getElementById("progressValue");

const historyButton = document.getElementById("showHistory");

// Создаём область для сообщений об ответе

const feedback = document.createElement("div");

feedback.className = "answer-feedback";

answerInput.insertAdjacentElement("afterend", feedback);


// ==========================================
// 2. ОСНОВНЫЕ ПЕРЕМЕННЫЕ
// ==========================================

const TOTAL_CARDS = 10;

let selectedCategory = "verbs";

let currentWords = [];
let currentIndex = 0;
let correctAnswers = 0;

let checkedCurrent = false;

let currentResults = [];


// ==========================================
// 3. СЛОВАРЬ СЛОВ
// ==========================================

// В каждой категории по 10 слов.
// В answers можно указывать несколько вариантов перевода.

const words = {

    nouns: [
        { word: "apple", answers: ["яблоко"] },
        { word: "book", answers: ["книга"] },
        { word: "house", answers: ["дом"] },
        { word: "water", answers: ["вода"] },
        { word: "friend", answers: ["друг", "подруга"] },
        { word: "school", answers: ["школа"] },
        { word: "table", answers: ["стол"] },
        { word: "window", answers: ["окно"] },
        { word: "family", answers: ["семья"] },
        { word: "city", answers: ["город"] }
    ],

    verbs: [
        { word: "hit", answers: ["ударять", "ударить"] },
        { word: "run", answers: ["бежать", "бегать"] },
        { word: "write", answers: ["писать"] },
        { word: "read", answers: ["читать"] },
        { word: "speak", answers: ["говорить"] },
        { word: "build", answers: ["строить"] },
        { word: "choose", answers: ["выбирать"] },
        { word: "bring", answers: ["приносить"] },
        { word: "think", answers: ["думать"] },
        { word: "teach", answers: ["учить", "обучать"] }
    ],

    adjectives: [
        { word: "happy", answers: ["счастливый", "счастливая"] },
        { word: "large", answers: ["большой", "большая"] },
        { word: "small", answers: ["маленький", "маленькая"] },
        { word: "bright", answers: ["яркий", "яркая"] },
        { word: "difficult", answers: ["трудный", "сложный"] },
        { word: "quiet", answers: ["тихий", "спокойный"] },
        { word: "brave", answers: ["смелый", "храбрый"] },
        { word: "careful", answers: ["осторожный", "внимательный"] },
        { word: "useful", answers: ["полезный", "полезная"] },
        { word: "friendly", answers: ["дружелюбный", "дружелюбная"] }
    ]

};


// Названия категорий для истории

const categoryNames = {
    nouns: "Существительные",
    verbs: "Глаголы",
    adjectives: "Прилагательные"
};


// ==========================================
// 4. ВЫБОР РЕЖИМА
// ==========================================

modeButtons.forEach(button => {

    button.addEventListener("click", function() {

        // Убираем активность со всех кнопок

        modeButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        // Выделяем выбранную кнопку

        this.classList.add("active");

        // Определяем категорию

        const mode = this.textContent.trim();

        if (mode === "Сущ") {
            selectedCategory = "nouns";
        }

        else if (mode === "Глагол") {
            selectedCategory = "verbs";
        }

        else if (mode === "Прилагательное") {
            selectedCategory = "adjectives";
        }

    });

});


// ==========================================
// 5. ПЕРЕМЕШИВАНИЕ СЛОВ
// ==========================================

function shuffleWords(array) {

    const shuffled = [...array];

    for (let i = shuffled.length - 1; i > 0; i--) {

        const j = Math.floor(Math.random() * (i + 1));

        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];

    }

    return shuffled;

}


// ==========================================
// 6. НАЧАЛО ИГРЫ
// ==========================================

function startGame() {

    // Загружаем слова выбранной категории

    currentWords = shuffleWords(words[selectedCategory]);

    // Сбрасываем статистику

    currentIndex = 0;
    correctAnswers = 0;

    checkedCurrent = false;

    currentResults = [];

    // Обновляем статистику

    totalCardsElement.textContent = TOTAL_CARDS;
    correctAnswersElement.textContent = correctAnswers;

    // Обнуляем прогресс

    progressFill.style.width = "0%";
    progressValue.textContent = "0%";

    // Очищаем поле ответа

    answerInput.value = "";
    answerInput.disabled = false;

    // Возвращаем название кнопки

    checkButton.textContent = "Проверить";

    // Убираем старую обратную связь

    feedback.textContent = "";
    feedback.className = "answer-feedback";

    // Показываем первое слово

    showNextWord();

    // Переключаем экран

    menuScreen.classList.remove("active");
    gameScreen.classList.add("active");

}


// ==========================================
// 7. ПОКАЗ СЛОВА
// ==========================================

function showNextWord() {

    // Показываем английское слово

    englishWord.textContent = currentWords[currentIndex].word;

    // Очищаем поле

    answerInput.value = "";
    answerInput.disabled = false;

    // Сбрасываем состояние проверки

    checkedCurrent = false;

    checkButton.textContent = "Проверить";

    feedback.textContent = "";
    feedback.className = "answer-feedback";

    // Фокус на поле ввода

    answerInput.focus();

}


// ==========================================
// 8. ПРОВЕРКА ОТВЕТА
// ==========================================

function checkAnswer() {

    // Если ответ уже проверен — переходим дальше

    if (checkedCurrent) {

        currentIndex++;

        // Если карточки закончились

        if (currentIndex >= TOTAL_CARDS) {

            finishGame();
            return;

        }

        showNextWord();
        return;

    }

    // Получаем ответ пользователя

    const userAnswer = answerInput.value
        .trim()
        .toLowerCase()
        .replace(/ё/g, "е");

    // Проверяем, не пустое ли поле

    if (userAnswer === "") {

        feedback.textContent = "Введите перевод слова!";
        feedback.className = "answer-feedback incorrect";

        answerInput.focus();
        return;

    }

    // Получаем правильные варианты ответа

    const correctVariants = currentWords[currentIndex].answers;

    const isCorrect = correctVariants.some(variant => {

        return variant
            .trim()
            .toLowerCase()
            .replace(/ё/g, "е") === userAnswer;

    });

    // Записываем результат карточки

    currentResults.push({

        word: currentWords[currentIndex].word,

        userAnswer: userAnswer,

        correct: isCorrect

    });

    // Если ответ правильный

    if (isCorrect) {

        correctAnswers++;

        correctAnswersElement.textContent = correctAnswers;

        feedback.textContent = "Правильно! Отличная работа!";
        feedback.className = "answer-feedback correct";

    }

    // Если ответ неправильный

    else {

        feedback.textContent =
            "Неверно! Правильный ответ: " + correctVariants[0];

        feedback.className = "answer-feedback incorrect";

    }

    // Обновляем прогресс

    const progress = ((currentIndex + 1) / TOTAL_CARDS) * 100;

    progressFill.style.width = progress + "%";

    progressValue.textContent = Math.round(progress) + "%";

    // Блокируем повторный ввод

    answerInput.disabled = true;

    checkedCurrent = true;

    // Меняем название кнопки

    if (currentIndex === TOTAL_CARDS - 1) {

        checkButton.textContent = "Завершить";

    } else {

        checkButton.textContent = "Следующее слово";

    }

}


// ==========================================
// 9. ЗАВЕРШЕНИЕ ИГРЫ
// ==========================================

function finishGame() {

    // Создаём запись о тренировке

    const gameRecord = {

        category: categoryNames[selectedCategory],

        date: new Date().toLocaleString("ru-RU"),

        correct: correctAnswers,

        total: TOTAL_CARDS,

        results: currentResults

    };

    // Получаем историю

    const history = getHistory();

    // Добавляем новую тренировку

    history.unshift(gameRecord);

    // Сохраняем историю

    localStorage.setItem("englishWordsHistory", JSON.stringify(history));

    // Показываем результат

    alert(
        "Тренировка завершена!\n\n" +
        "Категория: " + gameRecord.category + "\n" +
        "Правильных ответов: " + correctAnswers + " из " + TOTAL_CARDS
    );

    // Возвращаем пользователя в меню

    gameScreen.classList.remove("active");
    menuScreen.classList.add("active");

}


// ==========================================
// 10. КНОПКА НАЗАД
// ==========================================

function backToMenu() {

    // Не сохраняем незавершённую игру

    gameScreen.classList.remove("active");
    menuScreen.classList.add("active");

}


// ==========================================
// 11. ИЗМЕНЕНИЕ ИМЕНИ
// ==========================================

// Загружаем сохранённое имя

const savedName = localStorage.getItem("englishWordsName");

if (savedName) {
    userName.textContent = savedName;
}

// Нажатие на имя

userName.addEventListener("click", function() {

    const newName = prompt("Введите новое имя:", userName.textContent);

    if (newName !== null && newName.trim() !== "") {

        const cleanName = newName.trim();

        userName.textContent = cleanName;

        localStorage.setItem("englishWordsName", cleanName);

    }

});


// ==========================================
// 12. ИСТОРИЯ ИГР
// ==========================================

// Получение истории из памяти браузера

function getHistory() {

    try {

        return JSON.parse(
            localStorage.getItem("englishWordsHistory")
        ) || [];

    } catch (error) {

        return [];

    }

}


// Создаём окно истории

const historyModal = document.createElement("div");

historyModal.className = "history-modal";

historyModal.innerHTML = `
    <div class="history-window">

        <button class="close-history">✕</button>

        <h2>История игр</h2>

        <div class="history-list"></div>

    </div>
`;

document.body.appendChild(historyModal);


// Кнопка закрытия

const closeHistory = historyModal.querySelector(".close-history");


// Отображение истории

function showHistory() {

    const history = getHistory();

    const historyList = historyModal.querySelector(".history-list");

    historyList.innerHTML = "";

    if (history.length === 0) {

        historyList.textContent = "История игр пока пуста.";

    }

    else {

        history.forEach((game, index) => {

            const item = document.createElement("div");

            item.className = "history-item";

            const title = document.createElement("h3");

            title.textContent = game.category;

            const date = document.createElement("p");

            date.textContent = game.date;

            const score = document.createElement("p");

            score.textContent =
                "Правильных ответов: " +
                game.correct + " из " + game.total;

            const details = document.createElement("details");

            const summary = document.createElement("summary");

            summary.textContent = "Посмотреть ответы";

            details.appendChild(summary);

            game.results.forEach(result => {

                const line = document.createElement("p");

                line.textContent =
                    result.word + " — " +
                    result.userAnswer +
                    (result.correct ? " ✓" : " ✗");

                details.appendChild(line);

            });

            item.appendChild(title);
            item.appendChild(date);
            item.appendChild(score);
            item.appendChild(details);

            historyList.appendChild(item);

        });

    }

    historyModal.classList.add("visible");

}


// Закрытие истории

function hideHistory() {

    historyModal.classList.remove("visible");

}


// ==========================================
// 13. ПОДКЛЮЧЕНИЕ СОБЫТИЙ
// ==========================================

// Play

startButton.addEventListener("click", startGame);

// Проверка ответа / переход к следующему слову

checkButton.addEventListener("click", checkAnswer);

// Возврат в меню

backButton.addEventListener("click", backToMenu);

// История

historyButton.addEventListener("click", showHistory);

// Закрытие истории

closeHistory.addEventListener("click", hideHistory);


// Закрытие истории нажатием вне окна

historyModal.addEventListener("click", function(event) {

    if (event.target === historyModal) {

        hideHistory();

    }

});


// Проверка ответа клавишей Enter

answerInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {

        checkAnswer();

    }

});
