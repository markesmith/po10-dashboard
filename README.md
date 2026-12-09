# Power of 10 – best performances by year

A recreation of the old Power of 10 "best performances" matrix for
[my profile](https://www.powerof10.uk/Home/Athlete/e4416253-e209-4dd4-8321-f2eeabde4825):
one row per event, a PB column, then the fastest time in each year. Every time links to the race results on Power of 10.

- `index.html` – the page (no build step; works on desktop and phone)
- `data/results.json` – the results it shows
- `refresh.html` – how to refresh, with a bookmarklet
- `scripts/bookmarklet.js` – the bookmarklet's source (also captures age category and position in age group)

## Refreshing

Power of 10 needs a sign-in, so the data is refreshed by hand when new results appear:
open the profile signed in, click the bookmarklet, and upload the downloaded `results.json` into `data/`.
The bookmarklet reads only the year shown on the profile page (no extra requests to Power of 10)
and merges it into the current `data/results.json` from this repo.
