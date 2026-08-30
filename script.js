const cursor =
    document.querySelector(".cursor");


const cursorDot =
    document.querySelector(".cursor-dot");


const backgroundMusic =
    document.getElementById(
        "backgroundMusic"
    );


const musicButton =
    document.getElementById(
        "musicButton"
    );


const musicText =
    document.getElementById(
        "musicText"
    );


let mouseX = 0;
let mouseY = 0;

let cursorX = 0;
let cursorY = 0;

let fadeAnimation;



window.addEventListener(
    "load",
    () => {

        const loader =
            document.querySelector(
                ".page-loader"
            );


        setTimeout(
            () => {

                if (loader) {

                    loader.classList.add(
                        "loaded"
                    );

                }

            },
            400
        );


        setTimeout(
            () => {

                startMusicAutomatically();

            },
            600
        );

    }
);



document.addEventListener(
    "mousemove",
    (event) => {

        mouseX =
            event.clientX;

        mouseY =
            event.clientY;


        if (cursorDot) {

            cursorDot.style.left =
                mouseX + "px";


            cursorDot.style.top =
                mouseY + "px";

        }

    }
);



function animateCursor() {

    if (cursor) {

        cursorX +=
            (mouseX - cursorX) * 0.16;


        cursorY +=
            (mouseY - cursorY) * 0.16;


        cursor.style.left =
            cursorX + "px";


        cursor.style.top =
            cursorY + "px";

    }


    requestAnimationFrame(
        animateCursor
    );

}


animateCursor();



const interactiveElements =
    document.querySelectorAll(
        "a, button, .project-card, .skill-item"
    );


interactiveElements.forEach(
    (element) => {

        element.addEventListener(
            "mouseenter",
            () => {

                if (cursor) {

                    cursor.classList.add(
                        "active"
                    );

                }

            }
        );


        element.addEventListener(
            "mouseleave",
            () => {

                if (cursor) {

                    cursor.classList.remove(
                        "active"
                    );

                }

            }
        );

    }
);



const magneticElements =
    document.querySelectorAll(
        ".magnetic"
    );


magneticElements.forEach(
    (element) => {

        element.addEventListener(
            "mousemove",
            (event) => {

                const rect =
                    element.getBoundingClientRect();


                const x =
                    event.clientX -
                    rect.left -
                    rect.width / 2;


                const y =
                    event.clientY -
                    rect.top -
                    rect.height / 2;


                element.style.transform =
                    `translate(${x * 0.12}px, ${y * 0.12}px)`;

            }
        );


        element.addEventListener(
            "mouseleave",
            () => {

                element.style.transform =
                    "translate(0, 0)";

            }
        );

    }
);



const year =
    document.getElementById(
        "year"
    );


if (year) {

    year.textContent =
        new Date().getFullYear();

}



const navbar =
    document.querySelector(
        ".navbar"
    );


window.addEventListener(
    "scroll",
    () => {

        if (!navbar) {

            return;

        }


        if (
            window.scrollY > 60
        ) {

            navbar.classList.add(
                "navbar-scrolled"
            );

        } else {

            navbar.classList.remove(
                "navbar-scrolled"
            );

        }

    }
);



const revealElements =
    document.querySelectorAll(
        ".reveal"
    );


const revealObserver =
    new IntersectionObserver(

        (entries) => {

            entries.forEach(
                (entry) => {

                    if (
                        entry.isIntersecting
                    ) {

                        entry.target.classList.add(
                            "visible"
                        );


                        revealObserver.unobserve(
                            entry.target
                        );

                    }

                }
            );

        },

        {
            threshold: 0.1,

            rootMargin:
                "0px 0px -60px 0px"
        }

    );


revealElements.forEach(
    (element) => {

        revealObserver.observe(
            element
        );

    }
);



const projectCards =
    document.querySelectorAll(
        ".project-card"
    );


const portfolioModal =
    document.getElementById(
        "portfolioModal"
    );


const modalImage =
    document.getElementById(
        "modalImage"
    );


const modalTitle =
    document.getElementById(
        "modalTitle"
    );


const modalClose =
    document.getElementById(
        "modalClose"
    );


projectCards.forEach(
    (card) => {

        card.addEventListener(
            "click",
            () => {

                if (
                    !portfolioModal ||
                    !modalImage ||
                    !modalTitle
                ) {

                    return;

                }


                modalImage.src =
                    card.dataset.image;


                modalTitle.textContent =
                    card.dataset.title;


                portfolioModal.classList.add(
                    "active"
                );


                document.body.classList.add(
                    "modal-open"
                );

            }
        );

    }
);



function closeModal() {

    if (!portfolioModal) {

        return;

    }


    portfolioModal.classList.remove(
        "active"
    );


    document.body.classList.remove(
        "modal-open"
    );

}



if (modalClose) {

    modalClose.addEventListener(
        "click",
        closeModal
    );

}



if (portfolioModal) {

    portfolioModal.addEventListener(
        "click",
        (event) => {

            if (
                event.target === portfolioModal
            ) {

                closeModal();

            }

        }
    );

}



document.addEventListener(
    "keydown",
    (event) => {

        if (
            event.key === "Escape"
        ) {

            closeModal();

        }

    }
);



const discordButton =
    document.getElementById(
        "discordButton"
    );


if (discordButton) {

    discordButton.addEventListener(
        "click",
        async () => {

            const username =
                "@teocreates";


            try {

                await navigator.clipboard.writeText(
                    username
                );

            } catch (error) {

                console.error(
                    "Could not copy Discord username."
                );

            }

        }
    );

}



function setMusicPlayingUI() {

    if (
        !musicButton ||
        !musicText
    ) {

        return;

    }


    musicButton.classList.add(
        "playing"
    );


    musicText.textContent =
        "PAUSE MUSIC";


    musicButton.setAttribute(
        "aria-label",
        "Pause music"
    );

}



function setMusicPausedUI() {

    if (
        !musicButton ||
        !musicText
    ) {

        return;

    }


    musicButton.classList.remove(
        "playing"
    );


    musicText.textContent =
        "PLAY MUSIC";


    musicButton.setAttribute(
        "aria-label",
        "Play music"
    );

}



function fadeMusicIn() {

    if (!backgroundMusic) {

        return;

    }


    cancelAnimationFrame(
        fadeAnimation
    );


    backgroundMusic.volume = 0;


    const targetVolume = 0.45;

    const fadeDuration = 2500;

    const startTime =
        performance.now();



    function fade(
        currentTime
    ) {

        const progress =
            Math.min(
                (
                    currentTime -
                    startTime
                ) /
                fadeDuration,
                1
            );


        backgroundMusic.volume =
            targetVolume *
            progress;


        if (
            progress < 1
        ) {

            fadeAnimation =
                requestAnimationFrame(
                    fade
                );

        }

    }


    fadeAnimation =
        requestAnimationFrame(
            fade
        );

}



function fadeMusicOut(
    callback
) {

    if (!backgroundMusic) {

        return;

    }


    cancelAnimationFrame(
        fadeAnimation
    );


    const startVolume =
        backgroundMusic.volume;


    const fadeDuration = 700;

    const startTime =
        performance.now();



    function fade(
        currentTime
    ) {

        const progress =
            Math.min(
                (
                    currentTime -
                    startTime
                ) /
                fadeDuration,
                1
            );


        backgroundMusic.volume =
            startVolume *
            (
                1 - progress
            );


        if (
            progress < 1
        ) {

            fadeAnimation =
                requestAnimationFrame(
                    fade
                );

        } else {

            backgroundMusic.pause();


            if (callback) {

                callback();

            }

        }

    }


    fadeAnimation =
        requestAnimationFrame(
            fade
        );

}



async function startMusicAutomatically() {

    if (!backgroundMusic) {

        return;

    }


    backgroundMusic.volume = 0;


    try {

        await backgroundMusic.play();


        fadeMusicIn();


        setMusicPlayingUI();

    } catch (error) {

        setMusicPausedUI();

    }

}



if (
    backgroundMusic &&
    musicButton &&
    musicText
) {

    musicButton.addEventListener(
        "click",
        async () => {

            if (
                backgroundMusic.paused
            ) {

                backgroundMusic.volume = 0;


                try {

                    await backgroundMusic.play();


                    fadeMusicIn();


                    setMusicPlayingUI();

                } catch (error) {

                    console.error(
                        "Music could not play.",
                        error
                    );

                }

            } else {

                fadeMusicOut(
                    () => {

                        setMusicPausedUI();

                    }
                );

            }

        }
    );

}