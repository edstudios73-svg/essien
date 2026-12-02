# John Essien Music

Portfolio website for gospel minister John Essien, host of At His Feet at Christian Service Church, East Legon.

Live: https://essien.vercel.app

Plain HTML, CSS and JavaScript, no build step.

## Updating content

Edit `index.html`:

- **Next At His Feet date**: the "Next edition" block (currently "Date to be announced").
- **Past editions**: add a new row to the events list, and put its flyer in `images/flyers/`.
- **Music**: the YouTube video id is on the `.yt` button (`data-id`). Swap it for a newer video any time.
- **Hero carousel**: square photos in `images/cover/` (01–10, `.webp` + `.jpg`). Each slide's `data-title` is the "Now playing" text.
- **Contact**: phone numbers and socials (YouTube, TikTok, Facebook) in the hero and at the bottom.
- **Brand**: logo files in `images/brand/`. Teal `#05D6BD` comes from the logo.

Photos are in `images/` (At His Feet Experience 2026, by Bush Photography). `gallery/` holds the large versions, `thumbs/` the grid versions.
