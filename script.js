// ================================================================
// 🔥 CAL'S LINES 🔥
// Tap Cal and he says one of these. Add, change or remove freely!
// Keep each line inside quotes, with a comma at the end.
// ================================================================
const calLines = [
    "Took you long enough! Where's my cake?",
    "Twelve-twelve! Even the date knows how to make an entrance.",
    "Birthday rule: I get the biggest slice. No arguments.",
    "Another year older, and my horns are still the best in Eorzea.",
    "Careful, I'm hot! ...The candles. I meant the candles.",
    "Bring the gil, bring the gifts, bring the party!",
    "That's not a tail wag. It's a dignified birthday swish.",
    "I'm not crying. It's sand. Desert sand. Obviously.",
    "Make a wish! Mine's already standing right here.",
    "Hey! That tickles! ...Do it again.",
    "Thanks for celebrating with me. Seriously. Now dance!",
    "Is it hot out here or is it just me? It's me.",
];
// ================================================================


const music   = document.getElementById('birthdayMusic');
const btnPlay = document.getElementById('btn-play');
const btnMute = document.getElementById('btn-mute');
const intro   = document.getElementById('intro');
const cal     = document.getElementById('cal');
const bubble  = document.getElementById('bubble');
const hint    = document.querySelector('.hint');

// ---------- MUSIC ----------
function playMusic() {
    music.play().then(() => { btnPlay.textContent = "⏸️"; }).catch(() => {});
}
btnPlay.addEventListener('click', () => {
    if (music.paused) { playMusic(); }
    else { music.pause(); btnPlay.textContent = "▶️"; }
});
btnMute.addEventListener('click', () => {
    music.muted = !music.muted;
    btnMute.textContent = music.muted ? "🔇" : "🔊";
});

// ---------- OPENING: LIGHT THE CANDLES ----------
let started = false;
intro.addEventListener('click', () => {
    if (started) return;
    started = true;
    playMusic();
    document.querySelector('.intro-text').textContent = "🔥🔥🔥";
    document.querySelectorAll('.flame').forEach((flame, i) => {
        setTimeout(() => flame.classList.add('on'), 250 + i * 350);
    });
    setTimeout(() => intro.classList.add('lit'), 1100);
    setTimeout(() => {
        intro.classList.add('gone');
        burst(window.innerWidth / 2, window.innerHeight * 0.35, 90);
    }, 1900);
});

// ---------- RISING EMBERS IN THE SCENE ----------
const embers = document.getElementById('embers');
for (let i = 0; i < 22; i++) {
    const e = document.createElement('div');
    e.className = 'ember';
    const size = 3 + Math.random() * 5;
    e.style.width = e.style.height = size + 'px';
    e.style.left = (Math.random() * 100) + '%';
    e.style.setProperty('--drift', (Math.random() * 80 - 40) + 'px');
    e.style.animationDuration = (5 + Math.random() * 6) + 's';
    e.style.animationDelay = (-Math.random() * 10) + 's';
    embers.appendChild(e);
}

// ---------- TAP CAL ----------
let lastLine = -1;
let bubbleTimer;
cal.addEventListener('click', (ev) => {
    // bounce
    cal.classList.remove('bounce');
    void cal.offsetWidth;
    cal.classList.add('bounce');

    // pick a line (never the same one twice in a row)
    let n;
    do { n = Math.floor(Math.random() * calLines.length); } while (n === lastLine && calLines.length > 1);
    lastLine = n;
    bubble.textContent = calLines[n];
    bubble.classList.add('show');
    clearTimeout(bubbleTimer);
    bubbleTimer = setTimeout(() => bubble.classList.remove('show'), 3200);

    hint.classList.add('hidden');
    burst(ev.clientX, ev.clientY, 24);
});

// ---------- EMBER CONFETTI ----------
const confetti = document.getElementById('confetti');
const sparkColors = ['#ff2a2a', '#ff6a1a', '#ffc93c', '#fff3e0', '#2a0608', '#c8102e'];

function burst(x, y, count) {
    for (let i = 0; i < count; i++) {
        const s = document.createElement('div');
        s.className = 'spark';
        const size = 5 + Math.random() * 8;
        s.style.width = size + 'px';
        s.style.height = (size * (0.5 + Math.random())) + 'px';
        s.style.background = sparkColors[Math.floor(Math.random() * sparkColors.length)];
        s.style.left = x + 'px';
        s.style.top = y + 'px';
        confetti.appendChild(s);

        const angle = Math.random() * Math.PI * 2;
        const speed = 120 + Math.random() * 320;
        const dx = Math.cos(angle) * speed;
        const dy = Math.sin(angle) * speed - 120;
        const spin = Math.random() * 720 - 360;
        const anim = s.animate([
            { transform: 'translate(0,0) rotate(0deg)', opacity: 1 },
            { transform: `translate(${dx}px, ${dy + 260}px) rotate(${spin}deg)`, opacity: 0 }
        ], { duration: 1200 + Math.random() * 900, easing: 'cubic-bezier(.2,.7,.4,1)' });
        anim.onfinish = () => s.remove();
    }
}
