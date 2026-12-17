# Race results – best performances by year

My road racing history, laid out like the old Power of 10 "best performances" matrix:
one row per event, a PB column, then the fastest time in each year, plus every race
grouped by age category. Times link to official race results where they are still online.

- `index.html` – the page (no build step; works on desktop and phone)
- `data/results.json` – every race; this is the only data the page uses

## Adding a race

Open the page, expand **Add a race**, fill in the form and press **Add race**.

- With a GitHub token saved on the device (fine-grained, this repo only, *Contents: Read and write*),
  the race is committed straight to `data/results.json`.
- Without one, the race appears on the page and you can download the updated `results.json`
  and upload it to `data/` on GitHub.

The history up to December 2026 was originally collected from Power of 10; the page no longer
depends on that site.
