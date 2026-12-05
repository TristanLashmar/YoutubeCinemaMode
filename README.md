# YouTube Cinema Default

A Chromium extension (Brave, Chrome, Edge) that:

- Opens every YouTube video in Cinema (theater) mode, the same as pressing `T`.
- Hides the "Includes paid promotion" overlay on thumbnails, hover previews and the player.

## Install in Brave

1. Open `brave://extensions`.
2. Turn on **Developer mode** (top right).
3. Click **Load unpacked** and choose this `youtube-cinema-default` folder.
4. Reload any open YouTube tabs.

After you edit any file, click the reload icon on the extension's card, then reload YouTube.

## Notes

- Cinema mode is switched on once each time a video opens. If you press `T` to leave it, the
  extension leaves that video alone; the next video opens in Cinema mode again.
- It does nothing while the player is fullscreen.
- If YouTube renames its page elements, the selectors in `hide-paid-promotion.css` and
  `content.js` may need updating.
