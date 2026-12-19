
import '../css/style.css';

// Select HTML elements
const canvas = document.getElementById('starfield');
const ctx = canvas.getContext('2d');

const enterButton = document.getElementById('enterButton');
const surpriseMessage = document.getElementById('surpriseMessage');

const welcomeScreen = document.getElementById('welcomeScreen');
const guideScreen = document.getElementById('guideScreen');

const guideSymbol = document.getElementById('guideSymbol');
const guideCounter = document.getElementById('guideCounter');
const guideTitle = document.getElementById('guideTitle');
const guideDescription = document.getElementById('guideDescription');
const guideProgress = document.getElementById('guideProgress');

const guideBack = document.getElementById('guideBack');
const guideNext = document.getElementById('guideNext');
const guideSkip = document.getElementById('guideSkip');

// Star configuration
let stars = [];

function resizeCanvas() {
    const ratio = window.devicePixelRatio || 1;

    canvas.width = window.innerWidth * ratio;
    canvas.height = window.innerHeight * ratio;

    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

    createStars();
}

// Generate random stars
function createStars() {
    stars = [];

    const count = Math.min(
        Math.floor(window.innerWidth * window.innerHeight / 1800),
        450
    );

    for (let i = 0; i < count; i++) {
        stars.push({
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            radius: Math.random() * 1.4 + 0.3,
            opacity: Math.random(),
            speed: Math.random() * 0.008 + 0.002
        });
    }
}

// Animate the stars
function animateStars() {
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    stars.forEach(star => {
        star.opacity += star.speed;

        if (star.opacity > 1 || star.opacity < 0.15) {
            star.speed *= -1;
        }

        ctx.beginPath();

        ctx.arc(
            star.x,
            star.y,
            star.radius,
            0,
            Math.PI * 2
        );

        ctx.fillStyle = `rgba(235, 220, 255, ${star.opacity})`;

        ctx.fill();
    });

    requestAnimationFrame(animateStars);
}

// Initialize starfield
window.addEventListener('resize', resizeCanvas);

resizeCanvas();
animateStars();

// Guide content
const guidePages = [
    {
        symbol: '✦',
        title: 'Welcome to Your Universe, Ume',
        description: 'This little universe was created especially for you. Every planet holds an experience, every world has a secret, and somewhere among the stars, a special message is waiting.'
    },
    {
        symbol: '🪐',
        title: 'Explore Your Universe',
        description: 'You will find different planets floating in the galaxy. Select a planet to discover its name and story, then use its entry button to step inside. You can return to the galaxy whenever you like.'
    },
    {
        symbol: '✧',
        title: 'The Museum of Ume',
        description: 'Step into a little collection of beautiful details. Explore its different sections, read the stories, and look for hidden message buttons. Some discoveries are waiting to be revealed.'
    },
    {
        symbol: '♡',
        title: 'A Portrait That Comes Alive',
        description: 'Enter the portrait experience and choose Activate Camera. Allow camera access when your browser asks. Smile, blink, open your mouth, raise your eyebrows, and move your head to see the portrait respond. Your camera is used live and the experience does not record or upload your video.'
    },
    {
        symbol: '🌸',
        title: "Ume's Little Garden",
        description: 'A quiet garden full of little surprises. Click the flowers, touch the pond, and discover the wishing stone. Watch the butterflies, fireflies, glowing leaves, and moonlight.'
    },
    {
        symbol: '☄',
        title: 'Memories Beyond the Stars',
        description: 'Discover the Hidden Universe and explore its four glowing memory orbs. Click each one to reveal a little message. There is more to this world than meets the eye.'
    },
    {
        symbol: '✉',
        title: 'A Letter Written in Starlight',
        description: 'After exploring all four main planets, a special planet will appear. Enter it to discover the final letter. Take your time, Ume. This little journey was made just for you.'
    }
];

let currentGuidePage = 0;

function renderGuidePage() {
    const page = guidePages[currentGuidePage];

    guideSymbol.textContent = page.symbol;
    guideCounter.textContent =
        `YOUR JOURNEY · ${String(currentGuidePage + 1).padStart(2, '0')} / ${String(guidePages.length).padStart(2, '0')}`;

    guideTitle.textContent = page.title;
    guideDescription.textContent = page.description;

    guideBack.disabled = currentGuidePage === 0;

    if (currentGuidePage === guidePages.length - 1) {
        guideNext.querySelector('span:first-child').textContent = 'Start Exploring';
        guideNext.querySelector('.arrow').textContent = '✦';
        guideSkip.style.display = 'none';
    } else {
        guideNext.querySelector('span:first-child').textContent = 'Next';
        guideNext.querySelector('.arrow').textContent = '→';
        guideSkip.style.display = 'block';
    }

    guideProgress.innerHTML = '';

    guidePages.forEach((_, index) => {
        const dot = document.createElement('span');

        dot.className =
            index === currentGuidePage
                ? 'progress-dot active'
                : 'progress-dot';

        guideProgress.appendChild(dot);
    });
}

function openGuide() {
    welcomeScreen.hidden = true;
    guideScreen.hidden = false;

    currentGuidePage = 0;
    renderGuidePage();
}

function finishGuide() {
    try {
        localStorage.setItem('UmeUniverseGuideCompleted', 'true');
    } catch (error) {
        console.warn('Guide completion could not be saved.', error);
    }

    window.location.href = '/universe.html';
}

// Entrance button interaction
enterButton.addEventListener('click', () => {
    enterButton.disabled = true;

    surpriseMessage.textContent =
        'A little journey is waiting for you, Ume...';

    enterButton.querySelector('span:first-child').textContent =
        'Preparing your universe...';

    setTimeout(() => {
        let guideCompleted = false;

        try {
            guideCompleted =
                localStorage.getItem('UmeUniverseGuideCompleted') === 'true';
        } catch (error) {
            console.warn('Could not check guide progress.', error);
        }

        if (guideCompleted) {
            window.location.href = '/universe.html';
        } else {
            openGuide();
        }

    }, 900);
});

// Guide Next button
guideNext.addEventListener('click', () => {
    if (currentGuidePage < guidePages.length - 1) {
        currentGuidePage++;
        renderGuidePage();
    } else {
        finishGuide();
    }
});

// Guide Back button
guideBack.addEventListener('click', () => {
    if (currentGuidePage > 0) {
        currentGuidePage--;
        renderGuidePage();
    }
});

// Skip guide button
guideSkip.addEventListener('click', finishGuide);
