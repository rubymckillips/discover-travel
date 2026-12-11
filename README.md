# Discover Travel

Discover Travel extends Discover Prague into a browser-based planner and
passport for ten European cities. [Open Discover Travel](https://rubymckillips.github.io/discover-travel/).

## 10-city itinerary planner

Enter the city where you will be based this semester. For the instructor
demo, use **Prague**. Use **Plan a day** to enter a destination and describe
what you want to do. After you build an itinerary, you can save it and reopen
it from **Saved itineraries**. A transport panel compares modes from home.

Budgets are in USD. The planner shows USD and destination currency, based on the ECB reference rates for December 11, 2026. The planner matches common terms against a curated catalog and can arrange stops over multiple days. Times and prices
are estimates. Transport links let visitors check itineraries and fares for a
specific date.

## Travel passport and souvenir shop

Use **Log this stop** in an itinerary or choose a place in **Travel map**.
Select how you traveled and stamp the visit. The map shows logged routes and
their modes. Every first visit earns 20 points. In **Souvenir shop**, try on a
souvenir from a visited city, then spend points to keep and equip it. Progress
and the avatar stay in the current browser.

## Run locally

From the repository root, run `python3 -m http.server 8000 --directory docs`
and open `http://localhost:8000`. The original Discover Prague guide remains
available in the base commit, and its original workflow can still be rendered
with `python3 guide.py render`.

The travel map uses [Natural Earth public-domain country boundaries](https://www.naturalearthdata.com/about/terms-of-use/). Drag the map to pan, use the zoom buttons, or select a city to plan a day there. First-time stops in a city trigger an arrival animation. Build an itinerary and stamp a visit for a city to unlock its themed shirt in the wardrobe.

Budapest stops reference the [official city map](https://www.budapestinfo.hu/storage/files/4NTv8aOboKzWqGh0uJpYt8R8AtckZ4VDKOJSJtQB.pdf).
