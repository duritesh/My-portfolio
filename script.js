// Smooth scroll
function scrollToSection(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth" });
}

// Theme toggle
const themeToggleBtn = document.getElementById("themeToggle");
const THEME_KEY = "ritesh-theme";

function setTheme(theme) {
    if (theme === "light") {
        document.body.classList.add("light-theme");
        themeToggleBtn.textContent = "☀️";
    } else {
        document.body.classList.remove("light-theme");
        themeToggleBtn.textContent = "🌙";
    }
    localStorage.setItem(THEME_KEY, theme);
}

function initTheme() {
    const stored = localStorage.getItem(THEME_KEY);
    if (stored === "light" || stored === "dark") {
        setTheme(stored);
    } else {
        // default dark cyberpunk
        setTheme("dark");
    }
}

themeToggleBtn.addEventListener("click", () => {
    const isLight = document.body.classList.contains("light-theme");
    setTheme(isLight ? "dark" : "light");
});

// Preloader
window.addEventListener("load", () => {
    const preloader = document.getElementById("preloader");
    if (preloader) {
        preloader.style.opacity = "0";
        setTimeout(() => {
            preloader.style.display = "none";
        }, 500);
    }
});

// Typed.js init
function initTyped() {
    const el = document.querySelector(".typed-text");
    if (!el || typeof Typed === "undefined") return;

    new Typed(".typed-text", {
        strings: [
            "Frontend Developer",
            "Cybersecurity Learner",
            "Web App Builder",
            "Tech Explorer"
        ],
        typeSpeed: 60,
        backSpeed: 35,
        backDelay: 1500,
        loop: true
    });
}

// AOS init
function initAOS() {
    if (typeof AOS === "undefined") return;
    AOS.init({
        duration: 900,
        once: true,
        offset: 80
    });
}

// Particles.js config
function initParticles() {
    if (typeof particlesJS === "undefined") return;

    particlesJS("particles-js", {
        particles: {
            number: { value: 70, density: { enable: true, value_area: 800 } },
            color: { value: ["#7b5cff", "#00eaff", "#ffffff"] },
            shape: { type: "circle" },
            opacity: {
                value: 0.5,
                random: true
            },
            size: {
                value: 3,
                random: true
            },
            line_linked: {
                enable: true,
                distance: 130,
                color: "#7b5cff",
                opacity: 0.4,
                width: 1
            },
            move: {
                enable: true,
                speed: 2,
                direction: "none",
                random: false,
                out_mode: "out"
            }
        },
        interactivity: {
            detect_on: "canvas",
            events: {
                onhover: { enable: true, mode: "grab" },
                onclick: { enable: true, mode: "push" },
                resize: true
            },
            modes: {
                grab: { distance: 200, line_linked: { opacity: 0.6 } },
                push: { particles_nb: 3 }
            }
        },
        retina_detect: true
    });
}

// VanillaTilt is auto-applied via data-tilt attributes
function initTilt() {
    if (typeof VanillaTilt === "undefined") return;

    VanillaTilt.init(document.querySelectorAll("[data-tilt]"), {
        max: 15,
        speed: 400,
        glare: true,
        "max-glare": 0.2
    });
}

// Init everything on DOM ready
document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    initTyped();
    initAOS();
    initParticles();
    initTilt();
});
