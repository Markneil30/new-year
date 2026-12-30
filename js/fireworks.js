
const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

let particles = [];
let rockets = [];
let fireworksRunning = false;
let lastLaunch = 0;

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

resizeCanvas();
window.addEventListener("resize", resizeCanvas);

const colors = [
    "#ffd166",
    "#ff477e",
    "#ffffff",
    "#b388ff",
    "#68e1fd",
    "#ff9933",
    "#ffdd44"
];

// Create rocket
function launchRocket() {
    rockets.push({
        x: Math.random() * canvas.width * 0.8 + canvas.width * 0.1,
        y: canvas.height,
        targetY: canvas.height * (0.15 + Math.random() * 0.4),
        speed: 5 + Math.random() * 2,
        color: colors[Math.floor(Math.random() * colors.length)],
        trail: []
    });
}

// Firework explosion
function createFirework(x, y, color) {

    const count = 100;

    for (let i = 0; i < count; i++) {

        const angle = Math.random() * Math.PI * 2;
        const speed = 2 + Math.random() * 4;

        particles.push({
            x: x,
            y: y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            alpha: 1,
            decay: 0.012 + Math.random() * 0.008,
            gravity: 0.04,
            size: Math.random() * 2 + 1,
            color: Math.random() > 0.15 ? color : "#ffffff"
        });
    }

    // Golden sparkles
    for (let i = 0; i < 30; i++) {

        particles.push({
            x: x,
            y: y,
            vx: (Math.random() - 0.5) * 6,
            vy: (Math.random() - 0.5) * 6,
            alpha: 1,
            decay: 0.02,
            gravity: 0.05,
            size: 1.5,
            color: "#ffd700"
        });
    }
}

// Manual firework trigger
function createRandomFirework() {
    const x = Math.random() * canvas.width;
    const y = Math.random() * canvas.height * 0.5;
    const color = colors[Math.floor(Math.random() * colors.length)];

    createFirework(x, y, color);
}

// Animation
function animateFireworks() {

    if (!fireworksRunning) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Launch rockets regularly
    const now = performance.now();

    if (now - lastLaunch > 750) {
        launchRocket();
        lastLaunch = now;
    }

    // Rocket movement
    for (let i = rockets.length - 1; i >= 0; i--) {

        const r = rockets[i];

        r.trail.push({ x: r.x, y: r.y });

        if (r.trail.length > 8) {
            r.trail.shift();
        }

        r.y -= r.speed;

        // Rocket trail
        r.trail.forEach((point, index) => {

            ctx.globalAlpha = index / r.trail.length;
            ctx.fillStyle = r.color;

            ctx.beginPath();
            ctx.arc(point.x, point.y, 2, 0, Math.PI * 2);
            ctx.fill();
        });

        // Rocket head
        ctx.globalAlpha = 1;
        ctx.fillStyle = "#ffffff";
        ctx.shadowBlur = 12;
        ctx.shadowColor = r.color;

        ctx.beginPath();
        ctx.arc(r.x, r.y, 3, 0, Math.PI * 2);
        ctx.fill();

        ctx.shadowBlur = 0;

        if (r.y <= r.targetY) {
            createFirework(r.x, r.y, r.color);
            rockets.splice(i, 1);
        }
    }

    // Explosion particles
    for (let i = particles.length - 1; i >= 0; i--) {

        const p = particles[i];

        p.x += p.vx;
        p.y += p.vy;

        p.vx *= 0.985;
        p.vy *= 0.985;
        p.vy += p.gravity;

        p.alpha -= p.decay;

        if (p.alpha <= 0) {
            particles.splice(i, 1);
            continue;
        }

        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.shadowBlur = 8;
        ctx.shadowColor = p.color;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
    }

    ctx.globalAlpha = 1;
    ctx.shadowBlur = 0;

    requestAnimationFrame(animateFireworks);
}

// Start fireworks
function startFireworks() {

    if (fireworksRunning) return;

    fireworksRunning = true;
    lastLaunch = performance.now();

    animateFireworks();

    launchRocket();
}

// Extra fireworks
function createExtraFirework() {
    createRandomFirework();
}
