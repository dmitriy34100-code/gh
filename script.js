// Список стран Европы и их кодов для flagcdn.com
const europeFlags = [
    { name: "Франция", code: "fr" }, { name: "Германия", code: "de" },
    { name: "Италия", code: "it" }, { name: "Испания", code: "es" },
    { name: "Великобритания", code: "gb" }, { name: "Нидерланды", code: "nl" },
    { name: "Польша", code: "pl" }, { name: "Португалия", code: "pt" },
    { name: "Украина", code: "ua" }, { name: "Швеция", code: "se" },
    { name: "Норвегия", code: "no" }, { name: "Финляндия", code: "fi" },
    { name: "Греция", code: "gr" }, { name: "Швейцария", code: "ch" },
    { name: "Австрия", code: "at" }, { name: "Бельгия", code: "be" },
    { name: "Чехия", code: "cz" }, { name: "Дания", code: "dk" },
    { name: "Венгрия", code: "hu" }, { name: "Ирландия", code: "ie" }
];

const game = {
    level: 1,
    score: 0,
    lives: 3,
    timeLeft: 60,
    timerInterval: null,
    correctAnswer: null,

    start(lvl) {
        this.level = lvl;
        this.score = 0;
        this.lives = 3;
        this.timeLeft = 60;
        
        document.getElementById('start-screen').classList.add('hidden');
        document.getElementById('end-screen').classList.add('hidden');
        document.getElementById('game-screen').classList.remove('hidden');

        if(lvl === 2) {
            document.getElementById('timer-box').classList.remove('hidden');
            document.getElementById('lives-box').classList.add('hidden');
            this.startTimer();
        } else {
            document.getElementById('timer-box').classList.add('hidden');
            document.getElementById('lives-box').classList.remove('hidden');
        }
        
        this.nextQuestion();
    },

    startTimer() {
        clearInterval(this.timerInterval);
        this.timerInterval = setInterval(() => {
            this.timeLeft--;
            document.getElementById('timer-val').innerText = this.timeLeft;
            if(this.timeLeft <= 0) this.end("Время вышло!");
        }, 1000);
    },

    nextQuestion() {
        document.getElementById('message').innerText = "";
        const shuffled = [...europeFlags].sort(() => 0.5 - Math.random());
        const choices = shuffled.slice(0, 4);
        this.correctAnswer = choices[Math.floor(Math.random() * 4)];
        
        document.getElementById('country-name').innerText = this.correctAnswer.name;
        document.getElementById('level-val').innerText = this.level;
        document.getElementById('lives-val').innerText = this.lives;

        const grid = document.getElementById('options-grid');
        grid.innerHTML = '';

        choices.forEach(flag => {
            const btn = document.createElement('div');
            btn.className = 'flag-btn';
            btn.innerHTML = `<img src="flagcdn.com{flag.code}.png" alt="Flag">`;
            btn.onclick = () => this.check(flag);
            grid.appendChild(btn);
        });
    },

    check(selected) {
        if(selected.code === this.correctAnswer.code) {
            this.score++;
            if(this.score === 5 && this.level === 1) {
                alert("Уровень 1 пройден! Теперь на время!");
                this.start(2);
            } else if (this.score === 10 && this.level === 2) {
                this.end("Победа! Вы эксперт!");
            } else {
                this.nextQuestion();
            }
        } else {
            const msg = document.getElementById('message');
            msg.style.color = 'var(--error)';
            if(this.level === 1) {
                this.lives--;
                msg.innerText = "Неверно! -1 жизнь";
                if(this.lives <= 0) this.end("Жизни кончились");
                else setTimeout(() => this.nextQuestion(), 600);
            } else {
                this.timeLeft -= 5;
                msg.innerText = "Ошибка! -5 секунд";
                document.getElementById('timer-val').innerText = this.timeLeft;
                if(this.timeLeft <= 0) this.end("Время вышло");
                else setTimeout(() => this.nextQuestion(), 600);
            }
        }
    },

    end(msg) {
        clearInterval(this.timerInterval);
        document.getElementById('game-screen').classList.add('hidden');
        document.getElementById('end-screen').classList.remove('hidden');
        document.getElementById('end-title').innerText = msg;
        document.getElementById('final-score').innerText = this.score;
    }
};
