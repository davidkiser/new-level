# New Level

Demo website for New Level, a Pantera tribute band from Charlotte, NC. Plain HTML, CSS and JavaScript with no build step.

- **Shows:** add them to the band's "New Level Shows" Google Calendar. Title is the venue, location is the address, start time is when the music starts. Optional description lines: `Doors: 7 PM`, `Price: $15`, `Ages: 18+`, `Tickets: https://...`. Add each date as its own event, because a repeating event only shows once. GitHub copies the calendar to the site about once an hour (`tools/sync-shows.py`). To do it right away, run "Update shows from Google Calendar" under the Actions tab.
- **Photos, merch and email address:** edit `js/data.js`.
- **Set list and wording:** edit `index.html`.
- **Tech specs:** edit the input list in `tech-specs.html`, and replace `img/stage-plot.webp` and `files/new-level-tech-specs.pdf` when the stage plot changes.
- **Preview locally:** `python3 -m http.server` then open http://localhost:8000

## Before launch
1. In `js/data.js`, replace the sample merch, set the real email address, and set `demo: false`.
2. Replace the sample set list in `index.html`. The "sample", "stock" and "demo" notes disappear by themselves once `demo` is `false`.
3. Delete the `noindex` line from each HTML page.

The site is served at https://newlevelnc.com by GitHub Pages. The `CNAME` file sets that address, so keep it. DNS is managed at Cloudflare; leave the records as "DNS only".

The logo, photos and posters in `img/` were supplied for the site. The `merch-*.jpg` pictures are mockups made from [Unsplash](https://unsplash.com/license) photos. Fonts are Big Shoulders Display and Barlow (SIL Open Font License).
