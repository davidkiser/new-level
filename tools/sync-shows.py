"""Copy upcoming shows from the band's public Google Calendar into js/shows.js.

GitHub runs this every hour (.github/workflows/shows.yml). No password or key is needed.
Title = venue, Location = address, start time = when the music starts.
Description lines, all optional: "Doors: 7 PM", "Price: $15", "Ages: 18+",
"Tickets: https://...". Any other line is shown as a note.
"""
import html, json, re, sys, time, urllib.request
from datetime import datetime, timedelta
from pathlib import Path
from zoneinfo import ZoneInfo

CALENDAR = "bbf7bf46a3df0913d6afaf0d47051b2b9ac8ff728b3afb78e238beada2148bdb@group.calendar.google.com"
FEED = f"https://calendar.google.com/calendar/ical/{CALENDAR.replace('@', '%40')}/public/basic.ics"
HOME = ZoneInfo("America/New_York")
OUT = Path(__file__).resolve().parent.parent / "js" / "shows.js"


def fetch():
    for attempt in range(4):
        try:
            with urllib.request.urlopen(FEED, timeout=20) as r:
                text = r.read().decode("utf-8")
            if "END:VCALENDAR" in text:
                return text
        except OSError as e:
            print("Retrying:", e)
        time.sleep(5 * (attempt + 1))
    sys.exit("Could not read the calendar. The site keeps the shows it already has.")


def events(text):
    text = re.sub(r"\r?\n[ \t]", "", text)  # long lines are folded
    for block in re.findall(r"BEGIN:VEVENT(.*?)END:VEVENT", text, re.S):
        block = re.sub(r"BEGIN:VALARM.*?END:VALARM", "", block, flags=re.S)
        ev = {}
        for line in block.splitlines():
            m = re.match(r'([A-Z-]+)((?:;[^=:;]+=(?:"[^"]*"|[^:;]*))*):(.*)', line)
            if m:
                ev.setdefault(m[1], (m[2], m[3]))
        yield ev


def plain(ev, key):
    raw = ev.get(key, ("", ""))[1]
    raw = re.sub(r"\\(.)", lambda m: "\n" if m[1] in "nN" else m[1], raw)
    raw = re.sub(r"<br\s*/?>|</(?:p|div|li)>", "\n", raw, flags=re.I)
    return html.unescape(re.sub(r"</?[a-zA-Z][^>]*>", "", raw)).replace("\xa0", " ").strip()


def when(ev):
    params, value = ev["DTSTART"]
    if "T" not in value:  # all-day event: no start time
        return datetime.strptime(value, "%Y%m%d").date(), ""
    t = datetime.strptime(value.rstrip("Z"), "%Y%m%dT%H%M%S")
    zone = re.search(r'TZID="?([^;"]+)', params)
    t = t.replace(tzinfo=ZoneInfo("UTC") if value.endswith("Z") else ZoneInfo(zone[1]) if zone else HOME).astimezone(HOME)
    return t.date(), t.strftime("%H:%M")


def clock(text):
    m = re.search(r"(\d{1,2})(?::(\d\d))?\s*([ap])?\.?m?", text, re.I)
    if not m:
        return ""
    h, mins, half = int(m[1]), int(m[2] or 0), (m[3] or "").lower()
    if not half and h < 12 and not re.match(r"0\d:", m[0]):
        half = "p"  # "Doors: 7" means the evening
    if half:
        h = h % 12 + (12 if half == "p" else 0)
    return f"{h:02}:{mins:02}" if h < 24 and mins < 60 else ""


def show(ev):
    day, start = when(ev)
    place = " ".join(plain(ev, "LOCATION").split())
    m = re.search(r"([^,]+),\s*([A-Z]{2})(?:\s+\d{5}(?:-\d{4})?)?(?:,\s*(?:USA|United States))?$", place)
    s = {"date": day.isoformat(), "doors": "", "start": start, "venue": plain(ev, "SUMMARY") or "Venue to be announced",
         "city": f"{m[1].strip()}, {m[2]}" if m else place, "address": place, "price": "", "ages": "", "note": "", "tickets": ""}
    notes = []
    for line in filter(None, map(str.strip, plain(ev, "DESCRIPTION").splitlines())):
        m = re.match(r"(doors?|price|cover|cost|ages?|tickets?)\s*:\s*(.+)", line, re.I)
        key, val = (m[1].lower(), m[2].strip()) if m else ("", "")
        if key.startswith("door") and clock(val):
            s["doors"] = clock(val)
        elif key in ("price", "cover", "cost"):
            s["price"] = "Free" if val.lower().startswith(("free", "no cover")) else "$" + val if re.fullmatch(r"[\d.]+", val) else val
        elif key.startswith("age"):
            s["ages"] = val
        elif key.startswith("ticket") and re.search(r"https?://\S+", val):
            s["tickets"] = re.search(r"https?://\S+", val)[0]
        else:
            notes.append(line)
    s["note"] = " ".join(notes)
    return {k: v for k, v in s.items() if v or k in ("venue", "city")}


def build(text, today):
    shows = []
    for ev in events(text):
        owner = ev.get("ORGANIZER", ("", ""))[1].lower()
        if "DTSTART" not in ev or ev.get("STATUS", ("", ""))[1] == "CANCELLED":
            continue
        if owner and CALENDAR not in owner:  # an invitation from someone else, not a show the band added
            print("Skipped an invitation from outside the band.")
            continue
        s = show(ev)
        if s["date"] >= (today - timedelta(days=1)).isoformat():
            shows.append(s)
    shows.sort(key=lambda s: (s["date"], s.get("start", "")))
    rows = ",\n".join("  " + json.dumps(s, ensure_ascii=False).replace("<", "\\u003c") for s in shows)
    # The month below changes the file at least monthly, so the hourly job isn't paused for inactivity
    return (f"/* Made from the band's Google Calendar by tools/sync-shows.py. Don't edit: change the calendar instead.\n"
            f"   Last checked: {today:%B %Y} */\nwindow.NEW_LEVEL.shows = [\n{rows}\n];\n"), len(shows)


if __name__ == "__main__":
    out, n = build(fetch(), datetime.now(HOME).date())
    if not OUT.exists() or OUT.read_text(encoding="utf-8") != out:
        OUT.write_text(out, encoding="utf-8")
        print("Updated:", n, "upcoming")
    else:
        print("No change:", n, "upcoming")
