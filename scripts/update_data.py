"""Write data/results.json from the JSON that scripts/collect.js returns.
Usage: python3 scripts/update_data.py collected.json
Prints any races that are new since the last file, and flags new PBs."""
import json, sys, datetime, pathlib
REQ = {"year", "event", "time", "seconds", "date", "meeting", "results_url"}
new = json.load(open(sys.argv[1]))["rows"]
if len(new) < 60 or any(not REQ <= set(r) for r in new):
    sys.exit(f"Refusing to update: {len(new)} rows or missing fields")
path = pathlib.Path(__file__).resolve().parent.parent / "data" / "results.json"
old = json.loads(path.read_text())
seen = {r["results_url"] + r["event"] for r in old["rows"]}
added = [r for r in new if r["results_url"] + r["event"] not in seen]
old["rows"] = new
old["updated"] = datetime.datetime.now(datetime.timezone.utc).isoformat(timespec="seconds")
path.write_text(json.dumps(old, indent=1, ensure_ascii=False))
for r in added:
    pb = min(x["seconds"] for x in new if x["event"] == r["event"]) == r["seconds"]
    print(f"NEW: {r['event']} {r['time']} – {r['meeting']}, {r['date']}" + ("  ** NEW PB **" if pb else ""))
if not added:
    print("No new results")
