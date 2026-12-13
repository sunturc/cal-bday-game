// ================================================================
// 🔥 CAL'S LINES 🔥
// Tap Cal and he says one of these. Add, change or remove freely!
// Keep each line inside quotes, with a comma at the end.
// ================================================================
const calLines = [
    "Took you long enough! Where's my cake?",
    "Twelve-twelve! Even the date knows how to make an entrance.",
    "WAHHOOOOOOO",
    "GOOOOOOD EVVVVVVVVVVVVEEEEEEENNNING",
    "Careful, I'm hot! ...The candles. I meant the candles.",
    "Bring the gil, bring the gifts, bring the party! WAHHOo!",
    "DAD! MOM! VIK! IT'S MY BDAY TODAY!",
    "I'm not crying. It's sand. Desert sand. Obviously.",
    "Make a wish!",
    "Dear Azeyma, i wish for...",
    "Thanks for celebrating with me. Seriously. Now dance!",
    "Is it hot out here or is it just me? It's me.",
];
// ================================================================


// ================================================================
// 🤫 SECRET LINES 🤫
// overheat: tap Cal 5 times fast.
// The others: type the word on a keyboard (not case sensitive).
// ================================================================
const secretLines = {
    overheat: "TOO HOT! TOO HOT! ...I'm fine. Totally fine. Au Ra are fireproof. Probably.",
    VIK:      "VIK!! You came!! You brought cake, right? ...RIGHT?",
    AZEYMA:   "Dear Azeyma, thank you for another year of sunshine. And for making me this handsome.",
    CAKE:     "CAKE?! WHERE?! Nobody touch it, the first slice is MINE!",
    DAD:      "DADDDDDDDDDDDDDDDDDDDDD!!!!",
};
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
    if (music.paused) { setupBeat(); playMusic(); }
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
    setupBeat();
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

// ---------- SPEECH BUBBLE ----------
let bubbleTimer;
function say(text, ms = 3200) {
    bubble.textContent = text;
    bubble.classList.add('show');
    clearTimeout(bubbleTimer);
    bubbleTimer = setTimeout(() => bubble.classList.remove('show'), ms);
}
function bounce() {
    cal.classList.remove('bounce');
    void cal.offsetWidth;
    cal.classList.add('bounce');
}
function calCenter() {
    const r = cal.getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top + r.height * 0.4 };
}

// ---------- TAP CAL (+ OVERHEAT COMBO) ----------
const scene = document.getElementById('scene');
let lastLine = -1;
let taps = [];
let overheating = false;

cal.addEventListener('click', (ev) => {
    hint.classList.add('hidden');
    if (overheating) { burst(ev.clientX, ev.clientY, 30); return; }

    const now = Date.now();
    taps = taps.filter(t => now - t < 2000);
    taps.push(now);

    if (taps.length >= 5) {
        taps = [];
        overheat();
        return;
    }

    bounce();
    let n;
    do { n = Math.floor(Math.random() * calLines.length); } while (n === lastLine && calLines.length > 1);
    lastLine = n;
    say(calLines[n]);
    burst(ev.clientX, ev.clientY, 24);
});

function overheat() {
    overheating = true;
    cal.classList.remove('bounce');
    cal.classList.add('overheat');
    scene.classList.add('overheat');
    say(secretLines.overheat, 4000);
    const c = calCenter();
    let i = 0;
    const flames = setInterval(() => {
        burst(c.x + (Math.random() * 80 - 40), c.y + (Math.random() * 120 - 20), 30);
        if (++i >= 6) clearInterval(flames);
    }, 350);
    setTimeout(() => {
        cal.classList.remove('overheat');
        scene.classList.remove('overheat');
        overheating = false;
    }, 3500);
}

// ---------- SECRET WORDS (keyboard) ----------
const flash = document.getElementById('flash');
let typed = '';
document.addEventListener('keydown', (ev) => {
    if (!/^[a-z]$/i.test(ev.key)) return;
    typed = (typed + ev.key.toUpperCase()).slice(-10);
    const word = Object.keys(secretLines).find(w => w !== 'overheat' && typed.endsWith(w));
    if (!word) return;
    typed = '';
    hint.classList.add('hidden');
    bounce();
    say(secretLines[word], 4500);
    const c = calCenter();
    if (word === 'VIK') {
        burst(c.x, c.y, 50, ['💖', '❤️', '🧡']);
    } else if (word === 'AZEYMA') {
        flash.classList.add('on');
        setTimeout(() => flash.classList.remove('on'), 2200);
        burst(c.x, c.y - 80, 40, ['☀️', '✨']);
    } else if (word === 'DAD') {
        // excited triple jump + party burst
        [0, 450, 900].forEach(t => setTimeout(() => {
            bounce();
            const p = calCenter();
            burst(p.x, p.y, 25, ['🎉', '🥳', '❤️']);
        }, t));
    } else if (word === 'CAKE') {
        burst(c.x, c.y - 60, 45, ['🎂', '🍰', '🧁']);
    }
});

// ---------- CAL LEANS TOWARD YOUR CURSOR / FINGER ----------
const calTilt = document.getElementById('cal-tilt');
let tiltTarget = 0, tilt = 0, beat = 0;
window.addEventListener('pointermove', (ev) => {
    const c = calCenter();
    tiltTarget = Math.max(-1, Math.min(1, (ev.clientX - c.x) / (window.innerWidth / 2)));
});
window.addEventListener('pointerdown', (ev) => {
    const c = calCenter();
    tiltTarget = Math.max(-1, Math.min(1, (ev.clientX - c.x) / (window.innerWidth / 2)));
});
document.addEventListener('pointerleave', () => { tiltTarget = 0; });

// ---------- PULSE TO THE MUSIC ----------
let analyser = null, freq = null;
function setupBeat() {
    try {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC || analyser) return;
        const ctx = new AC();
        const src = ctx.createMediaElementSource(music);
        analyser = ctx.createAnalyser();
        analyser.fftSize = 512;
        analyser.smoothingTimeConstant = 0.6;
        src.connect(analyser);
        analyser.connect(ctx.destination);
        freq = new Uint8Array(analyser.frequencyBinCount);
        ctx.resume();
        music.addEventListener('play', () => ctx.resume());
    } catch (e) {
        analyser = null; // no pulsing, the music still plays normally
    }
}

let bassAvg = 0;
function frame() {
    // music pulse
    let target = 0;
    if (analyser && !music.paused) {
        analyser.getByteFrequencyData(freq);
        let sum = 0;
        for (let i = 1; i < 8; i++) sum += freq[i];
        const bass = sum / 7 / 255;
        bassAvg = bassAvg ? bassAvg * 0.97 + bass * 0.03 : bass;
        target = Math.max(0, Math.min(1, (bass - bassAvg * 0.9) * 6));
    }
    beat = target > beat ? target : beat * 0.9;
    scene.style.setProperty('--beat', beat.toFixed(3));

    // lean
    tilt += (tiltTarget - tilt) * 0.08;
    calTilt.style.transform = `rotate(${(tilt * 6).toFixed(2)}deg) translateX(${(tilt * 2).toFixed(2)}%) scale(${(1 + beat * 0.035).toFixed(4)})`;

    requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

// ---------- EMBER CONFETTI ----------
const confetti = document.getElementById('confetti');
const sparkColors = ['#8e2433', '#ff8a3c', '#ffc93c', '#fff3e0', '#24080d', '#b5524a'];

function burst(x, y, count, emojis) {
    for (let i = 0; i < count; i++) {
        const s = document.createElement('div');
        s.className = 'spark';
        if (emojis) {
            s.textContent = emojis[Math.floor(Math.random() * emojis.length)];
            s.style.fontSize = (18 + Math.random() * 16) + 'px';
        } else {
            const size = 5 + Math.random() * 8;
            s.style.width = size + 'px';
            s.style.height = (size * (0.5 + Math.random())) + 'px';
            s.style.background = sparkColors[Math.floor(Math.random() * sparkColors.length)];
        }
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
