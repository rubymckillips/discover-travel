# Travel passport and souvenir shop

A visitor can mark a specific catalog stop as visited from the itinerary
or city catalog. The passport lists visits by city. Each distinct stop
earns points once. Progress and the avatar are stored in the current browser.

The shop has one souvenir inspired by each of the ten launch cities.
Logging a stop in a city makes its souvenir available to try on, and the
visitor can spend points to own it. Previewing preserves the balance;
purchasing keeps the item in the wardrobe so it can be equipped later.
Show which items are locked, available, owned and equipped. Allow basic
avatar personalization from the start.

Use the planner's city and stop IDs and store visits, purchases and avatar
choices together. Keep purchases idempotent and show a message if storage
is unavailable. Verify a duplicate visit, a locked item, a preview, an
affordable purchase, equipping and persistence through reload.
