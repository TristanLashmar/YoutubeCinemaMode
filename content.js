// Put each watch page into Cinema (theater) mode once, when it opens.
// YouTube is a single-page app, so we re-run on its own navigation event.
// Clicking the player's size button does the same thing as pressing "T".

const RETRY_MS = 250;
const MAX_TRIES = 40; // ~10 seconds for the player to appear

let pending = null;

function enableTheater() {
  if (location.pathname !== "/watch") return true;
  const page = document.querySelector("ytd-watch-flexy");
  const button = document.querySelector(".ytp-size-button");
  if (!page || !button) return false; // player not ready yet

  if (!page.hasAttribute("theater") && !document.fullscreenElement) {
    button.click();
  }
  return true;
}

function onNavigate() {
  clearInterval(pending);
  if (enableTheater()) return;

  let tries = 0;
  pending = setInterval(() => {
    if (enableTheater() || ++tries >= MAX_TRIES) clearInterval(pending);
  }, RETRY_MS);
}

document.addEventListener("yt-navigate-finish", onNavigate);
