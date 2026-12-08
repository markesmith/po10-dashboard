# Power of 10 – best performances by year

A recreation of the old Power of 10 "best performances" matrix for
[my profile](https://www.powerof10.uk/Home/Athlete/e4416253-e209-4dd4-8321-f2eeabde4825):
one row per event, a PB column, then the fastest time in each year. Every time links to the race results on Power of 10.

- `index.html` – the page (no build step; works on desktop and phone)
- `data/results.json` – the results it shows
- `scripts/collect.js` – run on the signed-in profile page to collect results
- `scripts/update_data.py` – turns that output into `data/results.json`

Power of 10 needs a sign-in, so the data is refreshed every Monday morning by a
scheduled Claude task that reads the profile in a signed-in browser and commits the new file here.
