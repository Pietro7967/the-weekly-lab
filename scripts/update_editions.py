#!/usr/bin/env python3
"""Synchronize edition metadata with PDF files in edizioni/."""

import json
import re
import sys
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA_FILE = ROOT / "edizioni.json"
EDITIONS_DIR = ROOT / "edizioni"
FILENAME = re.compile(r"The_Weekly_Lab_Ed_(\d+)_(\d{4}-\d{2}-\d{2})\.pdf\Z", re.ASCII)
MONTHS = (
    "gennaio", "febbraio", "marzo", "aprile", "maggio", "giugno",
    "luglio", "agosto", "settembre", "ottobre", "novembre", "dicembre",
)


def main():
    data = json.loads(DATA_FILE.read_text(encoding="utf-8"))
    existing = {edition["fileName"]: edition for edition in data["edizioni"]}
    editions = []

    for path in EDITIONS_DIR.iterdir():
        if not path.is_file() or path.suffix.lower() != ".pdf":
            continue
        match = FILENAME.fullmatch(path.name)
        if not match:
            print(f"Nome PDF non conforme, ignorato: {path.name}", file=sys.stderr)
            continue
        number, raw_date = match.groups()
        try:
            publication_date = date.fromisoformat(raw_date)
        except ValueError:
            print(f"Data non valida, PDF ignorato: {path.name}", file=sys.stderr)
            continue

        edition = existing.get(path.name, {}).copy()
        edition.update(numero=number, data=raw_date, fileName=path.name)
        edition.pop("disponibile", None)
        edition.setdefault(
            "titolo",
            f"Edizione {number} — {publication_date.day} "
            f"{MONTHS[publication_date.month - 1]} {publication_date.year}",
        )
        edition.setdefault("annoEditoriale", "")
        edition.setdefault("sommario", [])
        summary_path = path.with_suffix(".json")
        if summary_path.exists():
            summary = json.loads(summary_path.read_text(encoding="utf-8"))
            if not isinstance(summary, list) or not all(
                isinstance(item, str) and item.strip() for item in summary
            ):
                raise ValueError(f"Sommario non valido: {summary_path.name}")
            edition["sommarioAutomatico"] = summary
        else:
            edition.pop("sommarioAutomatico", None)
        covers = [
            path.with_name(f"{path.stem}_post{extension}")
            for extension in (".jpg", ".jpeg", ".png", ".webp")
            if path.with_name(f"{path.stem}_post{extension}").is_file()
        ]
        if len(covers) > 1:
            raise ValueError(f"Più immagini di copertina per {path.name}: " +
                             ", ".join(cover.name for cover in covers))
        if covers:
            edition["copertinaAutomatica"] = covers[0].name
        else:
            edition.pop("copertinaAutomatica", None)
        editions.append(edition)

    editions.sort(key=lambda edition: (edition["data"], int(edition["numero"]), edition["numero"]), reverse=True)
    data["edizioni"] = editions
    DATA_FILE.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


if __name__ == "__main__":
    main()
