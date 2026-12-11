# Discover Prague

## What it does

Discover Prague helps me find things to do around Prague based on my interests in Czech food, culture, history, and art. I can give it a focused request or ask it to plan a free day. Codex researches the outing using public sources and drafts an itinerary. I review the result and decide whether to shortlist it. The local guide lets me browse my saved outings and filter to the shortlist.

## How to run

1. In Codex, ask it to follow `ps5/skills/research-prague-outing/SKILL.md` and give it an outing request. Examples are “three hours for Czech art and lunch” and “plan a free day in Prague.” Include a date or hard constraint if you have one.
2. Review the itinerary and its sources. Give Codex your decision, Shortlist or Pass. Ask it to save the exact request as temporary UTF-8 text and its draft as temporary JSON, then run the save command below with your decision. A passed run still counts as run evidence.
3. Generate the guide and open the resulting HTML in your browser. Regenerate it after saving a new outing.

From the assignments repository root, with Python 3.8 or newer:

```sh
python3 ps5/guide.py save czech-art-lunch /path/to/request.txt /path/to/draft.json shortlisted
python3 ps5/guide.py render
open ps5/prague-guide.html
```

Pass `passed` as the final argument for an outing you would skip. The guide is a local HTML file. Codex’s web search is used during the research step.

## Where its data lives

Each completed run has a folder in `ps5/examples/` with the original request (`input.txt`), agent draft and source URLs (`output.json`), and review decision (`decision.txt`). Each run has a new ID. The generated `ps5/prague-guide.html` is a rebuildable view of those files.
