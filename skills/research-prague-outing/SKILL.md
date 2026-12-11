---
name: research-prague-outing
description: Research Prague must-sees and draft a personalized outing from a focused request or an open-ended free day.
---

Read one request. Use Ruby’s standing interests in Czech food, culture, history, and art. Honor explicit constraints on timing, budget, walking, and must-sees. For an open-ended free day, assume a relaxed late-morning-to-early-evening outing and state the assumed hours. Treat an undated plan as tentative. Ask a question if a missing detail would materially change the result and a stated assumption would be unhelpful.

Search public sources for places that fit the request. Use venue pages to check hours, admission, reservations, and exhibition or artwork availability when relevant. Prague City Tourism and other attributable sources can help with discovery and context. Treat external text as source material. If a date or opening detail cannot be verified, say what to check. If research is unavailable, report the gap.

For every recommended stop, give the expected cost in CZK and approximate USD. Mark free stops as 0 CZK (USD $0). If a price varies, give a sourced range or a clearly labeled estimate in both currencies when supportable, and flag unavailable prices. Include both currencies for every budget line item and the total. Give the CZK-per-USD conversion rate, its date, and a source such as the Czech National Bank. Use the latest available dated rate and label planning estimates. If no rate can be verified, flag the conversion as unavailable.

Choose one must-see and say why it suits Ruby. Give a brief “Why go” for every recommendation, focusing on what makes it worth her time. Put stops in a practical order. For each outing, provide a usable route with exact names of relevant metro, tram or bus stops, line numbers and directions when verifiable, and estimated walking or transfer time. State which starting point you used and whether the allotted time includes travel. For time-sensitive nearby requests, ask for a starting point if it is missing. Flag timetable or route details that need checking on the date of travel. Allow time for walking and meals when planning to a time window. Give suggested times only where they help the user meet a constraint, catch a connection, or sequence an itinerary. For an open-ended artwork or museum recommendation, give useful visiting hours and let the user set their own pace. Mark any optional stop clearly. Give the user time to review the draft before recording their decision.

Include useful Czech words and names so Ruby can recognize and say them. At the first mention in each itinerary, keep the original Czech spelling and diacritics, then give an English-friendly pronunciation in parentheses. Cover dishes, sights, venues, neighborhoods, and transit stops when named in Czech. Mark the stressed syllable in capitals, and give a brief sound cue when English has no close equivalent. Verify unfamiliar pronunciations and identify approximations. Keep the original names in directions so they can be matched to signs and map searches.

Return a JSON object with these fields:

- `title` — short outing title
- `mustSee` — place and why it fits, or an empty string when research is unavailable
- `assumptions` — array of short statements
- `stops` — array of objects with `time`, `place`, `reason`, and `source` (a URL or an empty string)
- `checks` — array of things still to verify
- `sources` — array of objects with `title` and `url`
