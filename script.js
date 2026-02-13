const btn = document.getElementById('surprise-btn');
const wishesBtn = document.getElementById('wishes-btn');
const letterBtn = document.getElementById('letter-btn');
const countdownBtn = document.getElementById('countdown-btn');
const factsBtn = document.getElementById('facts-btn');
const quoteBtn = document.getElementById('quote-btn');
const musicbtn = document.getElementById('music-btn');

const area = document.querySelector('.animation-area');
const msg = document.getElementById('message');
const wishes = document.getElementById('wishes');
const letter = document.getElementById('letter');
const countdown = document.getElementById('countdown');
const facts = document.getElementById('facts');
const quoteBox = document.getElementById('quote');

// --- Typewriter Message ---
const message = "You are amazing, loved, and deserve all the happiness in the world 💖✨";
let index = 0;
function typeWriter() {
    if (index < message.length) {
        msg.textContent += message.charAt(index);
        index++;
        setTimeout(typeWriter, 80);
    }
}
typeWriter();

// --- Floating Hearts on Click ---
btn.addEventListener('click', () => {
    for (let i = 0; i < 30; i++) {
        const heart = document.createElement('div');
        heart.classList.add('heart');
        heart.style.left = Math.random() * window.innerWidth + 'px';
        heart.style.animationDuration = (2 + Math.random() * 3) + 's';
        area.appendChild(heart);
        setTimeout(() => { heart.remove(); }, 5000);
    }
    createConfetti();
});

// --- Confetti Effect ---
function createConfetti() {
    const colors = ['#FF69B4', '#ADD8E6', '#FFD700', '#FFB6C1', '#87CEFA', '#FF1493'];
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.classList.add('confetti');
        confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.left = Math.random() * window.innerWidth + 'px';
        confetti.style.top = Math.random() * window.innerHeight + 'px';
        area.appendChild(confetti);
        setTimeout(() => confetti.remove(), 2500);
    }
}

// --- Close All Sections Function ---
function closeAllSections() {
    wishes.classList.remove('show-wishes');
    letter.classList.remove('show-letter');
    countdown.classList.remove('show-countdown');
    facts.classList.remove('show-facts');
    quoteBox.classList.remove('show-quote');
}

// --- Toggle Functions (Only One Section at a Time) ---
wishesBtn.addEventListener('click', () => {
    const isOpen = wishes.classList.contains('show-wishes');
    closeAllSections();
    if (!isOpen) wishes.classList.add('show-wishes');
});

letterBtn.addEventListener('click', () => {
    const isOpen = letter.classList.contains('show-letter');
    closeAllSections();
    if (!isOpen) letter.classList.add('show-letter');
});

countdownBtn.addEventListener('click', () => {
    const isOpen = countdown.classList.contains('show-countdown');
    closeAllSections();
    if (!isOpen) {
        countdown.classList.add('show-countdown');
        startCountdown();
    }
});

factsBtn.addEventListener('click', () => {
    const isOpen = facts.classList.contains('show-facts');
    closeAllSections();
    if (!isOpen) facts.classList.add('show-facts');
});

quoteBtn.addEventListener('click', () => {
    const isOpen = quoteBox.classList.contains('show-quote');
    closeAllSections();
    if (!isOpen) quoteBox.classList.add('show-quote');
});

// --- Countdown Timer ---
function startCountdown() {
    // CHANGE THIS DATE to when you first became friends!
    const friendshipStart = new Date('2026-01-22').getTime();

    function updateCountdown() {
        const now = new Date().getTime();
        const distance = now - friendshipStart;

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        document.getElementById('days').textContent = days;
        document.getElementById('hours').textContent = hours;
        document.getElementById('minutes').textContent = minutes;
        document.getElementById('seconds').textContent = seconds;
    }

    updateCountdown();
    setInterval(updateCountdown, 1000);
}

// --- Quote Changer ---
const quotes = [
    "A true friend is someone who sees the pain in your eyes while everyone else believes the smile on your face.",
    "Friendship isn't about who you've known the longest. It's about who walked into your life and said 'I'm here for you.'",
    "Good friends are like stars. You don't always see them, but you know they're always there.",
    "A friend is someone who knows all about you and still loves you.",
    "In the cookie of life, friends are the chocolate chips.",
    "True friendship comes when the silence between two people is comfortable.",
    "Friends are the family we choose for ourselves."
];

function changeQuote() {
    const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
    document.getElementById('quote-text').textContent = `"${randomQuote}"`;
}

const musicBtn = document.getElementById('music-btn');
const bgMusic = document.getElementById('bgMusic');

let isPlaying = false;

musicBtn.addEventListener('click', () => {
    if (!isPlaying) {
        bgMusic.play();
        musicBtn.textContent = '🔇';
    } else {
        bgMusic.pause();
        musicBtn.textContent = '🎵';
    }
    isPlaying = !isPlaying;
});

// Optional: soft volume
bgMusic.volume = 0.4;


// --- Continuous Sparkles ---
function createSparkle() {
    const sparkle = document.createElement('div');
    sparkle.classList.add('sparkle');
    sparkle.style.left = Math.random() * window.innerWidth + 'px';
    sparkle.style.top = Math.random() * window.innerHeight + 'px';
    sparkle.style.animationDuration = (3 + Math.random() * 3) + 's';
    area.appendChild(sparkle);
    setTimeout(() => sparkle.remove(), 6000);
}

setInterval(createSparkle, 300);

// --- Disable Right Click & Copy Protection ---
document.addEventListener('contextmenu', (e) => e.preventDefault());
document.addEventListener('keydown', (e) => {
    // Disable Ctrl+C, Ctrl+U (view source), Ctrl+S (save), F12 (dev tools)
    if ((e.ctrlKey && (e.key === 'c' || e.key === 'u' || e.key === 's')) || e.key === 'F12') {
        e.preventDefault();
    }
});

