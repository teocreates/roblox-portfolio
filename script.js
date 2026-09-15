// =========================================
// CUSTOM CURSOR
// =========================================

const cursor = document.querySelector(".cursor");
const cursorDot = document.querySelector(".cursor-dot");

let mouseX = 0;
let mouseY = 0;

let cursorX = 0;
let cursorY = 0;


document.addEventListener("mousemove", (event) => {

    mouseX = event.clientX;
    mouseY = event.clientY;

    cursorDot.style.left = `${mouseX}px`;
    cursorDot.style.top = `${mouseY}px`;

});


function animateCursor() {

    cursorX += (mouseX - cursorX) * 0.16;
    cursorY += (mouseY - cursorY) * 0.16;

    cursor.style.left = `${cursorX}px`;
    cursor.style.top = `${cursorY}px`;

    requestAnimationFrame(animateCursor);

}


animateCursor();


// =========================================
// CURSOR HOVER
// =========================================

function setupCursorHover() {

    const elements = document.querySelectorAll(
        "a, button, .service-card, .portfolio-card"
    );


    elements.forEach((element) => {

        element.addEventListener("mouseenter", () => {
            cursor.classList.add("active");
        });


        element.addEventListener("mouseleave", () => {
            cursor.classList.remove("active");
        });

    });

}


setupCursorHover();


// =========================================
// SCROLL REVEAL
// =========================================

const revealElements =
    document.querySelectorAll(".reveal");


const revealObserver =
    new IntersectionObserver(

        (entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    revealObserver.unobserve(
                        entry.target
                    );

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


// =========================================
// DISCORD COPY
// =========================================

const discordButton =
    document.getElementById("discordButton");

const copyNotification =
    document.getElementById("copyNotification");


discordButton.addEventListener(
    "click",
    async () => {

        const discordUsername = "@teocreates";


        try {

            await navigator.clipboard.writeText(
                discordUsername
            );

        } catch (error) {

            const textArea =
                document.createElement("textarea");

            textArea.value = discordUsername;

            textArea.style.position = "fixed";
            textArea.style.opacity = "0";

            document.body.appendChild(textArea);

            textArea.select();

            document.execCommand("copy");

            textArea.remove();

        }


        copyNotification.classList.add("show");


        setTimeout(() => {

            copyNotification.classList.remove("show");

        }, 2200);

    }
);


// =========================================
// BACKGROUND MUSIC
// =========================================

const music =
    document.getElementById("backgroundMusic");

const musicButton =
    document.getElementById("musicButton");

const musicIcon =
    document.getElementById("musicIcon");


music.volume = 0;

let musicStarted = false;

let fadeInterval = null;


// =========================================
// MUSIC FADE
// =========================================

function fadeInMusic() {

    if (fadeInterval) {
        clearInterval(fadeInterval);
    }


    fadeInterval = setInterval(() => {

        if (music.volume < 0.45) {

            music.volume = Math.min(
                music.volume + 0.025,
                0.45
            );

        } else {

            clearInterval(fadeInterval);

            fadeInterval = null;

        }

    }, 100);

}


// =========================================
// START MUSIC
// =========================================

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

            // Autoplay can be blocked by browsers.
            // Interaction fallback handles this.

        });

}


// =========================================
// AUTOPLAY
// =========================================

window.addEventListener("load", () => {

    setTimeout(() => {

        startMusic();

    }, 700);

});


// =========================================
// AUTOPLAY FALLBACK
// =========================================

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


// =========================================
// MUSIC BUTTON
// =========================================

musicButton.addEventListener(
    "click",
    (event) => {

        event.stopPropagation();


        if (music.paused) {

            music.play()
                .then(() => {

                    musicStarted = true;

                    musicIcon.textContent = "♫";

                    fadeInMusic();

                });

        } else {

            music.pause();

            musicIcon.textContent = "♪";

        }

    }
);


// =========================================
// SMOOTH NAVIGATION
// =========================================

document
    .querySelectorAll('a[href^="#"]')
    .forEach((link) => {

        link.addEventListener(
            "click",
            (event) => {

                const targetId =
                    link.getAttribute("href");

                const target =
                    document.querySelector(targetId);


                if (!target) {
                    return;
                }


                event.preventDefault();


                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }
        );

    });


// =========================================
// NAVBAR SCROLL
// =========================================

const navbar =
    document.querySelector(".navbar");


let lastScrollY = 0;


window.addEventListener(
    "scroll",
    () => {

        const currentScroll =
            window.scrollY;


        if (currentScroll > 60) {

            navbar.style.boxShadow =
                "0 16px 50px rgba(0,0,0,.10)";

        } else {

            navbar.style.boxShadow =
                "0 12px 45px rgba(0,0,0,.07)";

        }


        lastScrollY = currentScroll;

    },
    {
        passive: true
    }
);


// =========================================
// REDUCE MOTION SUPPORT
// =========================================

const prefersReducedMotion =
    window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );


if (prefersReducedMotion.matches) {

    document.documentElement.style.scrollBehavior =
        "auto";

    document
        .querySelectorAll(".reveal")
        .forEach((element) => {

            element.classList.add("visible");

        });

}