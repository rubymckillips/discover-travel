"""Save Prague outing runs and render a local guide."""
import argparse
import json
import re
import sys
from html import escape
from pathlib import Path
from tempfile import NamedTemporaryFile, TemporaryDirectory
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parent
RUNS = ROOT / "examples"
DECISIONS = ("shortlisted", "passed")


def web_url(value):
    if not isinstance(value, str):
        return False
    try:
        url = urlsplit(value)
        return url.scheme in ("http", "https") and bool(url.hostname)
    except ValueError:
        return False


def validate_output(output):
    if not isinstance(output, dict):
        raise ValueError("The agent output must be a JSON object.")
    for key in ("title", "mustSee"):
        if not isinstance(output.get(key), str):
            raise ValueError(f"{key} must be text.")
    if not output["title"].strip():
        raise ValueError("The outing needs a title.")
    for key in ("assumptions", "checks"):
        values = output.get(key)
        if not isinstance(values, list) or any(not isinstance(v, str) for v in values):
            raise ValueError(f"{key} must be a list of notes.")
    for key, fields in (("stops", ("time", "place", "reason", "source")),
                        ("sources", ("title", "url"))):
        entries = output.get(key)
        if not isinstance(entries, list):
            raise ValueError(f"{key} must be a list.")
        for entry in entries:
            if not isinstance(entry, dict) or any(
                not isinstance(entry.get(field), str) for field in fields
            ):
                raise ValueError(f"Each item in {key} requires {', '.join(fields)}.")
            url = entry[fields[-1]]
            if (url or key == "sources") and not web_url(url):
                raise ValueError(f"Invalid web source in {key}: {url!r}")
    if (output["mustSee"].strip() or output["stops"]) and not output["sources"]:
        raise ValueError("Include sources for researched recommendations.")
    if not (output["mustSee"].strip() or output["stops"] or output["checks"]):
        raise ValueError("Include an outing or explain what prevented research.")


def save_run(run_id, request_path, output_path, decision):
    if not re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*", run_id):
        raise ValueError("Use a run ID made of lowercase letters, digits, and single hyphens.")
    destination = RUNS / run_id
    if destination.exists():
        raise ValueError(f"Run {run_id!r} already exists. Pick a new ID.")

    request = request_path.read_bytes()
    output = output_path.read_bytes()
    if not request.decode("utf-8").strip():
        raise ValueError("The request is empty.")
    validate_output(json.loads(output))
    with TemporaryDirectory(prefix=".prague-", dir=RUNS) as temp:
        draft = Path(temp) / "run"
        draft.mkdir()
        (draft / "input.txt").write_bytes(request)
        (draft / "output.json").write_bytes(output)
        (draft / "decision.txt").write_text(f"{decision}\n", encoding="utf-8")
        draft.rename(destination)
    return destination


def note_list(notes):
    return "<ul>" + "".join(f"<li>{escape(note)}</li>" for note in notes) + "</ul>"


def source_link(title, url):
    return f'<a href="{escape(url, quote=True)}">{escape(title)}</a>'


def render_card(run):
    output = json.loads((run / "output.json").read_text(encoding="utf-8"))
    validate_output(output)
    request = (run / "input.txt").read_text(encoding="utf-8")
    decision = (run / "decision.txt").read_text(encoding="utf-8").strip()
    if decision not in DECISIONS:
        raise ValueError("Unrecognized review decision.")

    stops = []
    for stop in output["stops"]:
        place = escape(stop["place"])
        if stop["source"]:
            place = source_link(stop["place"], stop["source"])
        stops.append(
            f'<li><span class="time">{escape(stop["time"])}</span>'
            f'<div><strong>{place}</strong><p>{escape(stop["reason"])}</p></div></li>'
        )
    itinerary = '<ol class="stops">' + "".join(stops) + "</ol>" if stops else ""
    assumptions = output["assumptions"]
    checks = output["checks"]
    sources = output["sources"]
    notes = '<details><summary>Request and research notes</summary>'
    notes += f'<p class="request">{escape(request)}</p>'
    if assumptions:
        notes += "<h3>Assumptions</h3>" + note_list(assumptions)
    if checks:
        notes += "<h3>Before you go</h3>" + note_list(checks)
    if sources:
        notes += "<h3>Sources</h3><ul>" + "".join(
            f'<li>{source_link(source["title"], source["url"])}</li>' for source in sources
        ) + "</ul>"
    notes += "</details>"
    highlight = (f'<p class="must-see"><strong>Must-see</strong> {escape(output["mustSee"])}</p>'
                 if output["mustSee"].strip() else '<p>Research incomplete</p>')
    return (
        f'<article data-decision="{decision}"><header><h2>{escape(output["title"])}</h2>'
        f'<span class="decision">{decision.title()}</span></header>'
        f'{highlight}{itinerary}{notes}</article>'
    )


def render_guide(destination):
    cards = []
    for run in sorted(RUNS.iterdir()):
        if not run.is_dir() or run.name.startswith("."):
            continue
        try:
            cards.append(render_card(run))
        except (OSError, ValueError) as error:
            print(f"Skipping {run.name}: {error}", file=sys.stderr)
    content = "\n".join(cards) or (
        '<p class="empty">Your saved outings will appear here after you review your first run.</p>'
    )
    template = (ROOT / "guide-template.html").read_text(encoding="utf-8")
    page = template.replace("<!-- OUTING_CARDS -->", content, 1)
    with NamedTemporaryFile(
        mode="w", encoding="utf-8", dir=destination.parent, delete=False
    ) as file:
        temporary = Path(file.name)
    try:
        temporary.write_text(page, encoding="utf-8")
        temporary.replace(destination)
    finally:
        temporary.unlink(missing_ok=True)
    return destination


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    commands = parser.add_subparsers(dest="command", required=True)
    save = commands.add_parser("save", help="Save a reviewed outing.")
    save.add_argument("id")
    save.add_argument("request", type=Path)
    save.add_argument("output", type=Path)
    save.add_argument("decision", choices=DECISIONS)
    render = commands.add_parser("render", help="Generate the local HTML guide.")
    render.add_argument("destination", nargs="?", type=Path, default=ROOT / "prague-guide.html")
    try:
        args = parser.parse_args()
        if args.command == "save":
            print(save_run(args.id, args.request, args.output, args.decision))
        else:
            print(render_guide(args.destination))
    except (ValueError, OSError) as error:
        print(f"Prague guide: {error}", file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
