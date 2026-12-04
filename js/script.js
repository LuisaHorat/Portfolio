if (document.querySelector(".project-page--footer-overlay")) {
    function updateProjectArrow() {
        document.body.toggleAttribute("data-gescrollt", window.scrollY > 0);
    }

    window.addEventListener("scroll", updateProjectArrow, { passive: true });
    updateProjectArrow();
}

document.addEventListener("click", (event) => {
    const projectHeading = event.target.closest(".project-page--footer-overlay .project-intro h1");
    if (!projectHeading) return;

    // Ein Klick auf einen Projekttitel scrollt in einer Sekunde an den Seitenanfang.
    const startPosition = window.scrollY || document.documentElement.scrollTop;
    const startTime = performance.now();
    const duration = 1000;

    function scrollToTop(currentTime) {
        const progress = Math.min((currentTime - startTime) / duration, 1);
        const easedProgress = 1 - Math.pow(1 - progress, 3);
        window.scrollTo(0, startPosition * (1 - easedProgress));

        if (progress < 1) {
            requestAnimationFrame(scrollToTop);
        }
    }

    requestAnimationFrame(scrollToTop);
});

const gallery = document.querySelector(".gallery");
const track = document.querySelector(".track");

if (gallery && track) {
    const projectCards = [...track.querySelectorAll(":scope > .project-card")];

    // Die zweite Kopie liegt direkt hinter der ersten und schliesst die Lücke beim Neustart.
    projectCards.forEach((card) => {
        const copy = card.cloneNode(true);
        const startColumn = Number.parseInt(getComputedStyle(card).gridColumnStart, 10);
        const endValue = getComputedStyle(card).gridColumnEnd;
        const endNumber = Number.parseInt(endValue.match(/-?\d+/)[0], 10);
        const endColumn = endValue.includes("span")
            ? startColumn + endNumber
            : endNumber;

        copy.style.gridColumn = `${startColumn + 12} / ${endColumn + 12}`;
        track.append(copy);
    });

    let progress = 0;

    function moveTrack() {
        // Jede Hälfte des Streifens zeigt dieselbe Projektfolge.
        const cycleWidth = track.offsetWidth / 2;
        track.style.setProperty("--horizontal-shift", `${-cycleWidth * progress}px`);
    }

    function moveTrackBy(distance) {
        progress = (progress + distance / (window.innerHeight * 0.8)) % 1;
        if (progress < 0) progress += 1;
        moveTrack();
    }

    function moveTrackWithWheel(event) {
        // Das Mausrad bewegt die Projektübersicht seitwärts statt die Seite nach unten.
        event.preventDefault();
        const distance = Math.abs(event.deltaX) > Math.abs(event.deltaY)
            ? event.deltaX
            : event.deltaY;
        moveTrackBy(distance);
    }

    let lastTouchX = 0;
    let lastTouchY = 0;

    window.addEventListener("touchstart", (event) => {
        if (event.touches.length === 1) {
            lastTouchX = event.touches[0].clientX;
            lastTouchY = event.touches[0].clientY;
        }
    }, { passive: true });

    window.addEventListener("touchmove", (event) => {
        if (event.touches.length !== 1) return;

        event.preventDefault();
        const touch = event.touches[0];
        const deltaX = lastTouchX - touch.clientX;
        const deltaY = lastTouchY - touch.clientY;
        const distance = Math.abs(deltaX) > Math.abs(deltaY) ? deltaX : deltaY;
        lastTouchX = touch.clientX;
        lastTouchY = touch.clientY;
        moveTrackBy(distance);
    }, { passive: false });

    window.addEventListener("wheel", moveTrackWithWheel, { passive: false });
    window.addEventListener("resize", moveTrack);
    moveTrack();
}
