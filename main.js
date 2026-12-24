// Change these two lines to make it yours
const MESSAGE = "Some moments are worth drawing. This is one of my favourites.";
const HEADING = "I drew us something";

const $ = id => document.getElementById(id);
$("title").textContent = HEADING;
const video = $("video"), note = $("note"), again = $("again");

function play() {
  note.textContent = "";
  again.hidden = true;
  video.currentTime = 0;
  video.play().catch(() => { video.controls = true; });
}
$("cover").addEventListener("click", () => {
  document.querySelector(".book").classList.add("open");
  play();
});
video.addEventListener("ended", () => {
  note.textContent = MESSAGE;
  again.hidden = false;
});
again.addEventListener("click", play);
