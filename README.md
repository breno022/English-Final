# ~/semester

My final reflection for First-Year Writing, built as a fake terminal you explore by typing commands.

## Structure

```
src/
├── index.html   the terminal page
├── style.css    colors, font, window, cursor blink
├── script.js    reads input, runs commands, prints output
├── content.js   ALL the writing, one entry per command
├── print.html   plain, printable version of the full reflection
└── images/      notebook scans, Dear Data, artist book photos
vercel.json      tells Vercel to serve the src/ folder
```

To change the writing, edit `src/content.js`. To preview, open `src/index.html` in a browser.

## Deploy

Plain HTML, CSS and JavaScript, with no build step. Vercel deploys every push to `main`.
