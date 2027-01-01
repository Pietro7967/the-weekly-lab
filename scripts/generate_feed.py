#!/usr/bin/env python3
"""Generate the RSS feed from the edition catalog."""

import json
import re
import xml.etree.ElementTree as ET
from datetime import datetime, timezone
from email.utils import format_datetime
from pathlib import Path
from urllib.parse import quote

ROOT = Path(__file__).resolve().parent.parent
SITE_URL = "https://pietro7967.github.io/the-weekly-lab/"
FILENAME = re.compile(r"The_Weekly_Lab_Ed_\d+_\d{4}-\d{2}-\d{2}\.pdf\Z", re.ASCII)


def main():
    data = json.loads((ROOT / "edizioni.json").read_text(encoding="utf-8"))
    editions = [edition for edition in data["edizioni"] if edition.get("disponibile") is not False]
    editions.sort(key=lambda edition: (edition["data"], int(edition["numero"])), reverse=True)

    rss = ET.Element("rss", {"version": "2.0"})
    channel = ET.SubElement(rss, "channel")
    ET.SubElement(channel, "title").text = "The Weekly Lab"
    ET.SubElement(channel, "link").text = SITE_URL
    ET.SubElement(channel, "description").text = "Le edizioni di The Weekly Lab: scienza, tecnologia e open source."
    ET.SubElement(channel, "language").text = "it"

    for edition in editions:
        filename = edition["fileName"]
        if not FILENAME.fullmatch(filename) or not (ROOT / "edizioni" / filename).is_file():
            raise ValueError(f"PDF non valido o mancante: {filename}")
        published = datetime.strptime(edition["data"], "%Y-%m-%d").replace(tzinfo=timezone.utc)
        url = SITE_URL + "edizioni/" + quote(filename)
        summary = edition.get("sommario") or edition.get("sommarioAutomatico") or []
        item = ET.SubElement(channel, "item")
        ET.SubElement(item, "title").text = edition["titolo"]
        ET.SubElement(item, "link").text = url
        ET.SubElement(item, "guid", {"isPermaLink": "true"}).text = url
        ET.SubElement(item, "pubDate").text = format_datetime(published, usegmt=True)
        ET.SubElement(item, "description").text = " · ".join(summary) if summary else edition["titolo"]

    ET.indent(rss, space="  ")
    ET.ElementTree(rss).write(ROOT / "feed.xml", encoding="utf-8", xml_declaration=True, short_empty_elements=False)


if __name__ == "__main__":
    main()
