# New Level

Demo website for New Level, a Pantera tribute band from Charlotte, NC. Plain HTML, CSS and JavaScript with no build step.

- **Shows, photos, merch and email address:** edit `js/data.js`.
- **Set list and wording:** edit `index.html`.
- **Preview locally:** `python3 -m http.server` then open http://localhost:8000

## Before launch
1. In `js/data.js`, replace the sample shows, photos and merch, set the real email address, and set `demo: false`.
2. Replace the sample set list in `index.html`. The "sample", "stock" and "demo" notes disappear by themselves once `demo` is `false`.
3. Delete the `noindex` line from each HTML page.

The site is served at https://newlevelnc.com by GitHub Pages. The `CNAME` file sets that address, so keep it. DNS is managed at Cloudflare; leave the records as "DNS only".

The logo, artwork and crowd photo (`logo.webp`, `logo-sm.webp`, `artwork.jpg`, `crowd-hangar.jpg`, and `crowd.jpg` as a spare, in `img/`) were supplied for the site. Placeholder photos are from [Unsplash](https://unsplash.com/license). Fonts are Big Shoulders Display and Barlow (SIL Open Font License).
