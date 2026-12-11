# Discover Travel

Discover Travel extends Discover Prague into a browser-based planner and
passport for ten European cities. [Open Discover Travel](https://rubymckillips.github.io/discover-travel/).

## 10-city itinerary planner

Use **Day planner** to select a destination and home base, enter an interest
prompt, and set a time and budget. It returns a compact schedule with real
places and links to directions. A transport panel compares modes from the
selected home base. The theme button switches between light and dark.

The planner matches common terms against a curated catalog. Times and prices
are estimates. Transport links let visitors check itineraries and fares for a
specific date.

## Travel passport and souvenir shop

Use **Log this stop** in an itinerary or choose a place in **Travel passport**.
Select how you traveled and stamp the visit. The map shows logged routes and
their modes. Every first visit earns 20 points. In **Souvenir shop**, try on a
souvenir from a visited city, then spend points to keep and equip it. Progress
and the avatar stay in the current browser.

## Run locally

From the repository root, run `python3 -m http.server 8000 --directory docs`
and open `http://localhost:8000`. The original Discover Prague guide remains
available from the header, and its original workflow can still be rendered
with `python3 guide.py render`.
