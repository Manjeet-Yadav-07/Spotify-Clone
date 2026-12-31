# Music Web Player

A responsive music player inspired by Spotify, built with vanilla HTML, CSS, and JavaScript. Songs are loaded from a local folder, and you can browse the library, play and pause tracks, skip forward and back, seek with a clickable progress bar, adjust volume with mute, search songs live, and use a slide-out sidebar on mobile.

## Features

- Song library loaded automatically from the `songs` folder
- Play, pause, next, and previous controls
- Clickable seekbar with current time and total duration
- Volume slider with mute toggle
- Live search that filters the song list
- Quick-play cards for featured tracks
- Responsive layout with an off-canvas sidebar on small screens

## Built With

- HTML5
- CSS3 (Flexbox, media queries, CSS variables are not yet used)
- JavaScript (ES6+, async/await, `fetch`, HTML5 Audio API)

## Project Structure

```
├── index.html      # Page layout and markup
├── style.css       # Main styles and responsive rules
├── utility.css     # Small helper classes
├── script.js       # Player logic
├── songs/          # Your .mp3 files
├── covers/         # Album cover images
└── svg/            # Icons
```

## Getting Started

### Prerequisites

- A modern web browser
- A local server (the app loads songs with `fetch`, so it won't work when opened directly as a file)

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/your-repo-name.git
   ```
2. Go into the project folder:
   ```bash
   cd your-repo-name
   ```
3. Add your `.mp3` files to the `songs` folder. Name them like `Song Name - Artist.mp3` so the title and artist display correctly.

4. Start a local server. Either of these works:
   ```bash
   npx serve
   ```
   ```bash
   python -m http.server 8000
   ```

5. Open the address shown in your terminal (for example, `http://localhost:8000`).

## How It Works

1. On load, `getSongs()` fetches the `songs` folder listing and keeps only the `.mp3` files.
2. `showSongs()` renders each track in the library list.
3. Clicking a song calls `playMusic()`, which sets the audio source, updates the playbar, and highlights the active track.
4. The `timeupdate` event keeps the seekbar and time display in sync with playback.
5. Clicking the seekbar converts the click position into a percentage and sets the playback time.

## What I Learned

- Loading and parsing data with `async/await` and `fetch`
- Controlling media with the HTML5 Audio API and its events
- Updating the DOM and handling user events
- Building a responsive layout with Flexbox and media queries

## Known Limitations

- Song titles and artists are inserted with `innerHTML`, so filenames should be trusted
- Cards that don't match a song play the next track instead of showing a message
- Seekbar supports clicks only, not dragging
- Interactive elements like cards are not fully keyboard accessible yet

## Future Improvements

- Escape user-facing text or use `textContent`
- Replace clickable `div`s with `<button>` elements
- Add drag support to the seekbar
- Move colors and sizes into CSS variables
- Add error messages when songs fail to load

## Credits

Inspired by Spotify's web player. Icons and cover images belong to their respective owners. Replace them with your own assets before publishing publicly.

## License

This project is for learning and portfolio purposes.
