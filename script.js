// Custom Cursor

const cursor = document.querySelector(".cursor");
const cursorDot = document.querySelector(".cursor-dot");

let mouseX = 0;
let mouseY = 0;

let cursorX = 0;
let cursorY = 0;

document.addEventListener("mousemove", (event) => {
    mouseX = event.clientX;
    mouseY = event.clientY;

    cursorDot.style.left = mouseX + "px";
    cursorDot.style.top = mouseY + "px";
});


function animateCursor() {
    cursorX += (mouseX - cursorX) * 0.16;
    cursorY += (mouseY - cursorY) * 0.16;

    cursor.style.left = cursorX + "px";
    cursor.style.top = cursorY + "px";

    requestAnimationFrame(animateCursor);
}

animateCursor();


// Cursor Hover Effects

const interactiveElements = document.querySelectorAll(
    "a, button, .service-card, .portfolio-placeholder"
);

interactiveElements.forEach((element) => {

    element.addEventListener("mouseenter", () => {
        cursor.classList.add("active");
    });

    element.addEventListener("mouseleave", () => {
        cursor.classList.remove("active");
    });

});


// Smooth Reveal Animations

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
    (entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                revealObserver.unobserve(entry.target);

            }

        });

    },
    {
        threshold: 0.12
    }
);


revealElements.forEach((element) => {
    revealObserver.observe(element);
});


// Discord Copy

const discordButton = document.getElementById("discordButton");
const copyNotification = document.getElementById("copyNotification");

discordButton.addEventListener("click", async () => {

    try {

        await navigator.clipboard.writeText("@teocreates");

    } catch (error) {

        const textArea = document.createElement("textarea");

        textArea.value = "@teocreates";

        document.body.appendChild(textArea);

        textArea.select();

        document.execCommand("copy");

        document.body.removeChild(textArea);

    }


    copyNotification.classList.add("show");


    setTimeout(() => {
        copyNotification.classList.remove("show");
    }, 2200);

});


// Background Music

const music = document.getElementById("backgroundMusic");
const musicButton = document.getElementById("musicButton");
const musicIcon = document.getElementById("musicIcon");

music.volume = 0;

let musicStarted = false;


// Fade In Music

function fadeInMusic() {

    const fadeInterval = setInterval(() => {

        if (music.volume < 0.45) {

            music.volume = Math.min(
                music.volume + 0.02,
                0.45
            );

        } else {

            clearInterval(fadeInterval);

        }

    }, 100);

}


// Start Music

function startMusic() {

    if (musicStarted) {
        return;
    }

    music.play()
        .then(() => {

            musicStarted = true;

            musicIcon.textContent = "♫";

            fadeInMusic();

        })
        .catch(() => {

            // Browser may block autoplay.
            // Music will attempt again when the user interacts.

        });

}


// Attempt Autoplay When Website Loads

window.addEventListener("load", () => {

    setTimeout(() => {
        startMusic();
    }, 500);

});


// Browser Autoplay Fallback

document.addEventListener(
    "click",
    () => {

        if (!musicStarted) {
            startMusic();
        }

    },
    {
        once: true
    }
);


// Music Button

musicButton.addEventListener("click", (event) => {

    event.stopPropagation();


    if (music.paused) {

        music.play();

        musicIcon.textContent = "♫";

        musicStarted = true;

    } else {

        music.pause();

        musicIcon.textContent = "♪";

    }

});


// Smooth Navigation Offset

document.querySelectorAll('a[href^="#"]').forEach((link) => {

    link.addEventListener("click", (event) => {

        const targetId = link.getAttribute("href");

        const target = document.querySelector(targetId);

        if (!target) {
            return;
        }

        event.preventDefault();

        target.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    });

});


// Subtle Navbar Background While Scrolling

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 40) {

        navbar.style.background =
            "rgba(9, 9, 9, 0.88)";

        navbar.style.backdropFilter =
            "blur(14px)";

    } else {

        navbar.style.background =
            "linear-gradient(to bottom, rgba(9, 9, 9, 0.95), rgba(9, 9, 9, 0))";

        navbar.style.backdropFilter =
            "blur(8px)";

    }

});