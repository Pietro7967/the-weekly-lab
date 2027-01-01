import importlib.util
import json
import tempfile
import unittest
from pathlib import Path


ROOT = Path(__file__).resolve().parent.parent
spec = importlib.util.spec_from_file_location("update_editions", ROOT / "scripts/update_editions.py")
updater = importlib.util.module_from_spec(spec)
spec.loader.exec_module(updater)


class CoverIndexTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        root = Path(self.temp.name)
        self.editions = root / "edizioni"
        self.editions.mkdir()
        self.catalog = root / "edizioni.json"
        self.old_dir, self.old_file = updater.EDITIONS_DIR, updater.DATA_FILE
        self.addCleanup(self.restore_paths)
        updater.EDITIONS_DIR, updater.DATA_FILE = self.editions, self.catalog
        self.stem = "The_Weekly_Lab_Ed_01_2027-01-01"
        (self.editions / f"{self.stem}.pdf").touch()
        self.catalog.write_text(json.dumps({"edizioni": [{
            "fileName": f"{self.stem}.pdf", "titolo": "Titolo personalizzato",
            "sommario": ["Testo editoriale"]
        }]}), encoding="utf-8")

    def restore_paths(self):
        updater.EDITIONS_DIR, updater.DATA_FILE = self.old_dir, self.old_file

    def edition(self):
        return json.loads(self.catalog.read_text(encoding="utf-8"))["edizioni"][0]

    def test_add_replace_and_remove_cover_preserves_editorial_fields(self):
        image = self.editions / f"{self.stem}_post.jpg"
        image.touch()
        updater.main()
        self.assertEqual(self.edition()["copertinaAutomatica"], image.name)
        self.assertEqual(self.edition()["titolo"], "Titolo personalizzato")
        self.assertEqual(self.edition()["sommario"], ["Testo editoriale"])
        image.unlink()
        replacement = self.editions / f"{self.stem}_post.webp"
        replacement.touch()
        updater.main()
        self.assertEqual(self.edition()["copertinaAutomatica"], replacement.name)
        replacement.unlink()
        updater.main()
        self.assertNotIn("copertinaAutomatica", self.edition())

    def test_multiple_covers_fail_without_changing_catalog(self):
        (self.editions / f"{self.stem}_post.jpg").touch()
        (self.editions / f"{self.stem}_post.png").touch()
        original = self.catalog.read_text(encoding="utf-8")
        with self.assertRaisesRegex(ValueError, "Più immagini"):
            updater.main()
        self.assertEqual(self.catalog.read_text(encoding="utf-8"), original)


if __name__ == "__main__":
    unittest.main()
