# Playlist·.

Y2K-style desk with a clear acrylic computer and a click-wheel MP3 player.
Add your own MP3 files on the computer, plug the cable in, send songs over and play them on the player.

- `index.html` — the whole app
- `manifest.webmanifest`, icons — install to the home screen as an app
- `sw.js` — loads the latest version first, falls back to the saved copy after 4 seconds or when offline

Songs and settings are stored in each browser (IndexedDB), never on the server.
