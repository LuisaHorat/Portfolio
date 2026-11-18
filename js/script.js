const gallery = document.querySelector(".gallery");
const track = document.querySelector(".track");

if (!gallery || !track) {
    // The horizontal scroll effect only applies to the project overview.
} else {

function moveTrackWithScroll() {
    const scrollRange = gallery.offsetHeight - window.innerHeight;
    const progress = scrollRange > 0
        ? Math.min(1, Math.max(0, -gallery.getBoundingClientRect().top / scrollRange))
        : 0;
    const maxShift = track.scrollWidth - window.innerWidth;

    track.style.setProperty("--horizontal-shift", `${-maxShift * progress}px`);
}

window.addEventListener("scroll", moveTrackWithScroll, { passive: true });
window.addEventListener("resize", moveTrackWithScroll);
moveTrackWithScroll();
}
