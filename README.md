# Shivam Zala portfolio: day and night

Plain HTML, CSS and JS. No build step, so it drops straight into GitHub Pages.

- Day mode shows professional work: an experience and education timeline side by side, the toolbox, and the "Read the chart" data viz game.
- Night mode shows projects, after-hours activities, and the "Beat the buzzer" basketball game (45 second clock, drag to shoot, threes and swishes).
- Each job and school shows its logo, loaded from the organization's website icon. If a logo can't load (or the org has no site), a colored letter badge shows instead. To use your own logo files, drop them in `assets/` and add `src: 'assets/your-file.png'` to that item's `logo` in `app.js`.
- Link previews: `assets/og-image.jpg` (1200x630) plus Open Graph and Twitter tags in `index.html`, so a shared link shows a card on LinkedIn, X and iMessage. LinkedIn caches cards, so after a change use its Post Inspector to refresh.
- The switch in the header remembers the last mode, and `#day` / `#night` in the URL picks one directly.

## Try it locally

```
cd portfolio-daynight
python3 -m http.server 8000
```

Then open http://localhost:8000. The visitor counter stays in preview mode anywhere except shivamzal.github.io.

## Put it live on GitHub Pages

1. Back up your current `ShivamZal.github.io` repo (a branch called `old-site` is enough).
2. Copy `index.html`, `styles.css`, `app.js` and the `assets/` folder into the repo root, replacing the old `index.html`.
3. Commit and push to the branch Pages serves from (usually `main`).
4. Open https://shivamzal.github.io after a minute or two.

## Visitor counter

- Uses Abacus (https://abacus.jasoncameron.dev), which is free and needs no account.
- Counts once per browser session, and only on shivamzal.github.io.
- See the total any time at https://abacus.jasoncameron.dev/get/shivamzal-github-io/visits
- Caveats: the key is public, so anyone could bump it, and a key unused for 6 months expires (each visit resets that).
- If you want something sturdier later, GoatCounter is free but needs you to create your own account. Swap the `COUNTER` block at the top of `app.js`.

## Edit content

All the text lives in arrays at the top of `app.js`: `ROLES`, `TOOLBOX`, `PROJECTS`, `EXTRAS`. Change those and refresh.

## Timeline and tab icon
- Experience and education share one vertical year line: work cards on the left, school on the right, each placed at its real dates with newest at the top, so gaps and overlaps line up. The colored rail beside a card shows how long it ran. School dates are years only. On phones it falls back to one column in date order. The layout is built in buildJourney() in app.js from the ROLES and EDU dates.
- Tab icon is an SZ monogram: favicon.ico, assets/favicon.png, assets/apple-touch-icon.png, assets/icon-192.png. Browsers cache favicons, so a hard refresh may be needed.
- Drevol, Laxmi and RevokarmaHub logos are local files in assets/logos/.
