/*==============================
          ANIMATIONS
===============================*/

// Partículas flutuantes no fundo do hero
function initParticles() {
    const hero = document.querySelector("#hero");
    if (!hero) return;

    const canvas = document.createElement("canvas");
    canvas.className = "particles-canvas";
    hero.appendChild(canvas);

    const ctx = canvas.getContext("2d");
    let particles = [];
    let animationId = null;

    const COLORS = ["#00d4ff", "#009ec3", "#ffffff"];

    function resize() {
        canvas.width = hero.offsetWidth;
        canvas.height = hero.offsetHeight;
    }

    function createParticles() {
        particles = [];
        const count = Math.min(60, Math.floor(canvas.width / 22));
        for (let i = 0; i < count; i++) {
            particles.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                radius: Math.random() * 2 + 1,
                speedX: (Math.random() - 0.5) * 0.4,
                speedY: (Math.random() - 0.5) * 0.4,
                color: COLORS[Math.floor(Math.random() * COLORS.length)],
                opacity: Math.random() * 0.5 + 0.2
            });
        }
    }

    function draw() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => {
            p.x += p.speedX;
            p.y += p.speedY;

            if (p.x < 0 || p.x > canvas.width) p.speedX *= -1;
            if (p.y < 0 || p.y > canvas.height) p.speedY *= -1;

            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            ctx.fillStyle = p.color;
            ctx.globalAlpha = p.opacity;
            ctx.fill();
        });
        ctx.globalAlpha = 1;
        animationId = requestAnimationFrame(draw);
    }

    function start() {
        resize();
        createParticles();
        draw();
    }

    function stop() {
        if (animationId) {
            cancelAnimationFrame(animationId);
            animationId = null;
        }
    }

    window.addEventListener("resize", () => {
        resize();
        createParticles();
    });

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                start();
            } else {
                stop();
            }
        });
    }, { threshold: 0.1 });

    observer.observe(hero);
}

// Efeito de digitação (typing)
function initTyping() {
    const el = document.querySelector("[data-typing]");
    if (!el) return;

    const words = JSON.parse(el.dataset.typing || '["Computação"]');
    let wordIndex = 0;
    let charIndex = 0;
    let deleting = false;

    function type() {
        const currentWord = words[wordIndex % words.length];

        if (!deleting) {
            el.textContent = currentWord.slice(0, charIndex + 1);
            charIndex++;
            if (charIndex === currentWord.length) {
                deleting = true;
                setTimeout(type, 1800);
                return;
            }
            setTimeout(type, 90);
        } else {
            el.textContent = currentWord.slice(0, charIndex - 1);
            charIndex--;
            if (charIndex === 0) {
                deleting = false;
                wordIndex++;
                setTimeout(type, 400);
                return;
            }
            setTimeout(type, 45);
        }
    }

    type();
}

// Efeito 3D tilt nos cards
function initTilt() {
    const cards = document.querySelectorAll("[data-tilt]");

    cards.forEach(card => {
        card.addEventListener("mousemove", (e) => {
            const rect = card.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;

            card.style.transform =
                `perspective(800px) rotateY(${x * 8}deg) rotateX(${y * -8}deg) translateY(-6px)`;
        });

        card.addEventListener("mouseleave", () => {
            card.style.transform = "";
        });
    });
}

