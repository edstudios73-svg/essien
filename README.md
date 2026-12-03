# John Essien Music

Portfolio website for gospel minister John Essien, host of At His Feet at Christian Service Church, East Legon.

Live: https://essien.vercel.app

Plain HTML, CSS and JavaScript, no build step.

## Updating content

Edit `index.html`:

- **Next At His Feet date**: the "Next edition" block (currently "Date to be announced").
- **Past editions**: add a new row to the events list, and put its flyer in `images/flyers/`.
- **Music**: the YouTube video id is on the `.yt` button (`data-id`). Swap it for a newer video any time.
- **Hero slideshow**: 12 black-and-white photos in `images/hero/` (`NN-l.webp` for large screens, `NN-s.webp` for phones), shown as hard cuts. Speed is `ms` in `script.js` and `--slide` in `styles.css` (0.8 seconds). Update the `/12` counter in `index.html` if you add or remove slides.
- **Home collage**: five photos in music formats (record sleeve, 7-inch single, CD case, cassette, backstage pass), from `images/frames/`. **View gallery** opens `gallery.html`, which holds every photo.
- **Contact**: phone numbers and socials (YouTube, TikTok, Facebook) in the hero and at the bottom.
- **Brand**: logo files in `images/brand/`. The only colours are the logo navy `#0A1648` and white.

Photos are in `images/` (At His Feet Experience 2026, by Bush Photography). `gallery/` holds the large versions, `thumbs/` the grid versions; add both, then a line in `gallery.html`. Studio portraits: `portrait-*.jpg`.
