const track = document.querySelector(".endlos-reihe");
const items = [...track.children];
const requestedProject = new URLSearchParams(window.location.search).get("projekt");
 
let width = 0;
let target = 0;
let current = 0;
let touchX = 0;
let initialProjectCentered = false;
 
for (let i = 0; i < 2; i++) {
  items.forEach((item) => track.append(item.cloneNode(true)));
}
 
function measure() {
  track.style.setProperty("--oben", track.getBoundingClientRect().top + "px");
  width = track.children[items.length].offsetLeft - items[0].offsetLeft;

  // Ein Link von einer Projektseite übergibt die Nummer der Kachel, die mittig stehen soll.
  if (requestedProject && !initialProjectCentered) {
    const item = items.find((entry) => entry.querySelector("a")?.getAttribute("href") === `${requestedProject}.html`);
    const image = item?.querySelector("img");

    if (item && image?.complete && image.naturalWidth > 0) {
      const itemRect = item.getBoundingClientRect();
      const trackLeft = track.getBoundingClientRect().left;
      current = itemRect.left - trackLeft + itemRect.width / 2 - window.innerWidth / 2;
      target = current;
      initialProjectCentered = true;
    }
  }
}
 
function animate() {
  current += (target - current) * 0.1;
 
  if (current >= width) {
    current -= width;
    target -= width;
  }
  if (current < 0) {
    current += width;
    target += width;
  }
 
  track.style.transform = `translateX(${-current}px)`;
  requestAnimationFrame(animate);
}
 
addEventListener("wheel", (e) => {
  e.preventDefault();
  target += e.deltaY + e.deltaX;
}, { passive: false });
 
addEventListener("touchstart", (e) => {
  touchX = e.touches[0].clientX;
});
 
addEventListener("touchmove", (e) => {
  target += touchX - e.touches[0].clientX;
  touchX = e.touches[0].clientX;
});
 
addEventListener("load", measure);
addEventListener("resize", measure);
 
measure();
animate();
