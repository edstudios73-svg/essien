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
- **Home sections**: What John does (three photo cards from `images/cards/`), About, Where it began (navy band: the 2016 start as Bro. John, and a dated timeline of early flyers in `images/flyers/early-*.jpg` ending at At His Feet), Music (three releases with covers in `images/music/`: The Name of Jesus on Boomplay, ADONAI on Audiomack, At His Feet Experience on YouTube), At His Feet events with a Guest ministrations row (Lady On Her Knees '25, The Elevation World Centre), Gallery (five photos and a **View gallery** button to `gallery.html`), Booking.
- **Buttons and thumbnails**: 3px corners on buttons, 2px on images (`--btn-radius`, `--radius` in `styles.css`). Brand icons come from Simple Icons; the Boomplay icon is `images/icons/boomplay.png`.
- **Gallery page**: six sections, each with its own layout. At His Feet 2026 is a 4-column grid (first 12 shown, then "Show all"); Guest ministrations is one tall photo beside three wide ones (`LOHK-25`, `EWC-*`); Praise Night 2025 is a carousel (`PN_*`); Christian Service Church is a 3-column grid that starts with the video `video/csc-live.mp4` (`CSC-*`); Behind the scenes is three tall over four square (`BTS-*`); Portraits is two rows of five. Where it began (2016 to 2018) has the early flyers, 2016 photos by Turkson Photography (`EY16-*`) and 2018 Brothers in Worship photos by Lee's (`EY18-*`).
- **Social preview**: `images/og/john-essien.jpg` and `images/og/john-essien-gallery.jpg` (1200x630), set in the `og:` and `twitter:` tags at the top of each page.
- **Fonts**: Instrument Serif for headings, Geist for text, Geist Mono for small details.
- **Contact**: phone numbers and socials (YouTube, TikTok, Facebook) in the hero and at the bottom.
- **Brand**: logo files in `images/brand/`. The only colours are the logo navy `#0A1648` and white.

Photos are in `images/` (At His Feet Experience 2026, by Bush Photography). `gallery/` holds the large versions, `thumbs/` the grid versions; add both, then a line in `gallery.html`. Studio portraits: `portrait-*.jpg`.
