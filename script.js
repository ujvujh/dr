const gift = document.getElementById('gift');
const openButton = document.getElementById('openButton');
const resultMessage = document.getElementById('resultMessage');

let isOpened = false;

openButton.addEventListener('click', () => {

    if (isOpened) return;

    isOpened = true;

    // Открываем коробку
    gift.classList.add('opened');

    // Блокируем повторное нажатие
    openButton.disabled = true;

    // Меняем текст кнопки
    openButton.querySelector('span:first-child').textContent =
        'Сюрприз открыт!';

    openButton.querySelector('.button-arrow').textContent = '♥';

    // Показываем сообщение
    resultMessage.classList.add('show');

});

/* ===== ЭТАП 3: КНОПКА "ДАЛЬШЕ" И ЭКРАН С ПОДАРКАМИ ===== */

const nextButton = document.getElementById('nextButton');
const content = document.querySelector('.content');
const giftsScreen = document.getElementById('giftsScreen');
const giftsHint = document.getElementById('giftsHint');
const miniGifts = document.querySelectorAll('.mini-gift');

// Показываем кнопку "Дальше", когда письмо открылось
const observer = new MutationObserver(() => {
    if (gift.classList.contains('opened')) {
        setTimeout(() => {
            nextButton.hidden = false;
        }, 1600);
        observer.disconnect();
    }
});
observer.observe(gift, { attributes: true, attributeFilter: ['class'] });

// Переход на экран с подарками
nextButton.addEventListener('click', () => {
    content.style.display = 'none';
    giftsScreen.classList.add('active');
});

// Подарки открываются в любом порядке
let openedCount = 0;

miniGifts.forEach((giftEl) => {
    giftEl.addEventListener('click', () => {
        if (giftEl.classList.contains('opened')) return;

        giftEl.classList.add('opened');
        openedCount++;

        if (openedCount === miniGifts.length) {
            giftsHint.textContent = 'Все подарки открыты ♡';
        } else {
            giftsHint.textContent = `Открыто ${openedCount} из 3 — можно выбрать любой`;
        }
    });
});
/* ===== ЭТАП 4: КНОПКА "ДАЛЬШЕ" ПОСЛЕ ПОДАРКОВ + КОЛЕСО ФОРТУНЫ ===== */

const nextButton2 = document.getElementById('nextButton2');
const wheelScreen = document.getElementById('wheelScreen');
const wheel = document.getElementById('wheel');
const wheelResult = document.getElementById('wheelResult');
const wheelResultText = document.getElementById('wheelResultText');

// Показываем кнопку "Дальше" после открытия всех трёх подарков
// (переопределяем логику открытия подарков)

// Пожелания (6 штук)
const wishes = [
    'Пусть этот год принесёт тебе много радости и ярких моментов!',
    'Впереди — только счастье, любовь и удивительные приключения!',
    'Пусть все мечты обязательно исполнятся!',
    'Тебя ждёт год перемен к лучшему и приятных сюрпризов!',
    'Пусть рядом всегда будут люди, которые тебя любят!',
    'Этот год — твой год. Пусть он будет незабываемым!'
];

// Показываем кнопку "Дальше" после всех подарков
const giftObserver = new MutationObserver(() => {
    const opened = document.querySelectorAll('.mini-gift.opened').length;
    if (opened === miniGifts.length) {
        setTimeout(() => {
            nextButton2.hidden = false;
        }, 800);
    }
});

miniGifts.forEach((g) => {
    giftObserver.observe(g, { attributes: true, attributeFilter: ['class'] });
});

// Переход на экран с колесом
nextButton2.addEventListener('click', () => {
    giftsScreen.classList.remove('active');
    giftsScreen.style.display = 'none';
    wheelScreen.classList.add('active');
});

// Вращение колеса
let isSpinning = false;

wheel.addEventListener('click', () => {
    if (isSpinning) return;
    isSpinning = true;

    // Скрываем предыдущий результат
    wheelResult.classList.remove('show');

    // Случайное пожелание
    const randomIndex = Math.floor(Math.random() * wishes.length);

    // Угол: 5-8 полных оборотов + случайный сектор
    // Сектора по 60°. Центр сектора i = i*60 + 30.
    // Указатель сверху (0°). Чтобы сектор i оказался под указателем,
    // нужно повернуть колесо на (360 - (i*60 + 30)) + кратно 360.
    const sectorCenter = randomIndex * 60 + 30;
    const targetAngle = 360 - sectorCenter;
    const fullTurns = (5 + Math.floor(Math.random() * 4)) * 360;
    const finalAngle = fullTurns + targetAngle;

    // Сбрасываем и задаём новый поворот
    wheel.style.transition = 'transform 4s cubic-bezier(0.17, 0.67, 0.12, 0.99)';
    wheel.style.transform = `rotate(${finalAngle}deg)`;
    wheel.classList.add('spinning');

    // По окончании вращения
    setTimeout(() => {
        wheelResultText.textContent = wishes[randomIndex];
        wheelResult.classList.add('show');
        isSpinning = false;
        wheel.classList.remove('spinning');

        // Сбрасываем угол, чтобы следующий клик вращал заново
        // (но визуально оставляем — просто снимаем трансформ после паузы)
        // Оставляем как есть, следующий клик добавит ещё обороты.
    }, 4100);
});
/* ===== ЭТАП 5: КНОПКА "ДАЛЬШЕ" ПОД КОЛЕСОМ + ФИНАЛ С ФОТО ===== */

const nextButton3 = document.getElementById('nextButton3');
const finalScreen = document.getElementById('finalScreen');
const finalPhoto = document.getElementById('finalPhoto');
const birthdayMusic = document.getElementById('birthdayMusic');
const confettiCanvas = document.getElementById('confettiCanvas');

// Показываем кнопку "Дальше" под колесом после первого вращения
// (или сразу — как только колесо показалось). Сделаем: после первого результата.
const wheelObserver = new MutationObserver(() => {
    if (wheelResult.classList.contains('show')) {
        setTimeout(() => {
            nextButton3.hidden = false;
        }, 500);
        wheelObserver.disconnect();
    }
});
wheelObserver.observe(wheelResult, { attributes: true, attributeFilter: ['class'] });

// Переход на финальный экран
nextButton3.addEventListener('click', () => {
    wheelScreen.classList.remove('active');
    wheelScreen.style.display = 'none';
    finalScreen.classList.add('active');

    // Запускаем музыку (с учётом autoplay-политики: клик уже был — можно)
    birthdayMusic.volume = 0.7;
    birthdayMusic.play().catch(() => {
        // Если браузер всё же заблокировал — покажем подсказку
        console.warn('Музыка не запустилась автоматически');
    });

    // Запускаем конфетти
    startConfetti();
});

/* ===== КОНФЕТТИ НА CANVAS ===== */

let confettiParticles = [];
let confettiAnimationId = null;

function startConfetti() {
    const ctx = confettiCanvas.getContext('2d');

    function resizeCanvas() {
        confettiCanvas.width = window.innerWidth;
        confettiCanvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const colors = [
        '#ffb6c6', '#ffe0e7', '#a91f43', '#c52e50',
        '#ffd700', '#fff0f3', '#e85c7b', '#ff6b9d'
    ];

    // Создаём частицы — «взрыв» из центра
    confettiParticles = [];
    const count = 180;

    for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 4 + Math.random() * 12;

        confettiParticles.push({
            x: window.innerWidth / 2,
            y: window.innerHeight / 2,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed - 4,
            size: 6 + Math.random() * 8,
            color: colors[Math.floor(Math.random() * colors.length)],
            rotation: Math.random() * Math.PI * 2,
            rotationSpeed: (Math.random() - 0.5) * 0.3,
            gravity: 0.25,
            friction: 0.99,
            opacity: 1,
            shape: Math.random() > 0.5 ? 'rect' : 'circle'
        });
    }

    function animate() {
        ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);

        let alive = 0;

        confettiParticles.forEach((p) => {
            p.vx *= p.friction;
            p.vy *= p.friction;
            p.vy += p.gravity;
            p.x += p.vx;
            p.y += p.vy;
            p.rotation += p.rotationSpeed;

            // Затухание
            if (p.y > window.innerHeight * 0.7) {
                p.opacity -= 0.008;
            }

            if (p.opacity > 0) {
                alive++;
                ctx.save();
                ctx.globalAlpha = Math.max(0, p.opacity);
                ctx.translate(p.x, p.y);
                ctx.rotate(p.rotation);
                ctx.fillStyle = p.color;

                if (p.shape === 'rect') {
                    ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 1.6);
                } else {
                    ctx.beginPath();
                    ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
                    ctx.fill();
                }

                ctx.restore();
            }
        });

        if (alive > 0) {
            confettiAnimationId = requestAnimationFrame(animate);
        } else {
            ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
        }
    }

    if (confettiAnimationId) cancelAnimationFrame(confettiAnimationId);
    animate();
}