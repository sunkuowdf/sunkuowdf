#!/usr/bin/env python3
"""Unit tests for editorial GitHub profile SVG generator and username sync."""

from __future__ import annotations

import json
import sys
import tempfile
import unittest
import xml.etree.ElementTree as ET
from pathlib import Path

SCRIPTS_DIR = Path(__file__).resolve().parent
ROOT = SCRIPTS_DIR.parents[1]
sys.path.insert(0, str(SCRIPTS_DIR))

import generate_profile_cards as gpc  # noqa: E402
import sync_username as su  # noqa: E402


class ProfileCardTests(unittest.TestCase):
    def setUp(self) -> None:
        self.config = gpc.load_config()

    def test_format_num(self) -> None:
        self.assertEqual(gpc.format_num(0), "0")
        self.assertEqual(gpc.format_num(999), "999")
        self.assertEqual(gpc.format_num(1234), "1,234")
        self.assertEqual(gpc.format_num(12500), "12.5k")

    def test_aggregate_languages_filters_hidden(self) -> None:
        mock_user = {
            "repositories": {
                "nodes": [
                    {
                        "name": "repo-a",
                        "languages": {
                            "edges": [
                                {"size": 700, "node": {"name": "Python", "color": "#3572A5"}},
                                {"size": 500, "node": {"name": "HTML", "color": "#e34c26"}},
                                {"size": 300, "node": {"name": "TypeScript", "color": "#3178c6"}},
                            ]
                        },
                    }
                ]
            }
        }
        langs = gpc.aggregate_languages(mock_user)
        self.assertEqual([name for name, _, _ in langs], ["Python", "TypeScript"])
        self.assertAlmostEqual(langs[0][2], 70.0, places=1)
        self.assertAlmostEqual(langs[1][2], 30.0, places=1)

    def test_render_all_svgs_valid_xml(self) -> None:
        stats, langs = gpc.normalize_stats(None, self.config)
        svgs = {
            "hero-light": gpc.render_hero_svg(self.config, "light"),
            "hero-dark": gpc.render_hero_svg(self.config, "dark"),
            "hero-compact": gpc.render_compact_hero(self.config),
            "activity-light": gpc.render_activity_svg(self.config["username"], stats, langs, "light"),
            "activity-dark": gpc.render_activity_svg(self.config["username"], stats, langs, "dark"),
            "activity-compact": gpc.render_compact_activity(self.config["username"], stats, langs),
            "stack-light": gpc.render_stack_svg("light", compact=False),
            "stack-dark": gpc.render_stack_svg("dark", compact=False),
            "stack-compact-light": gpc.render_stack_svg("light", compact=True),
            "stack-compact-dark": gpc.render_stack_svg("dark", compact=True),
        }
        for name, content in svgs.items():
            with self.subTest(svg=name):
                root = ET.fromstring(content)
                self.assertTrue(root.tag.endswith("svg"))
                self.assertEqual(root.attrib.get("fill"), "none")

        self.assertIn("Kuo Sun", svgs["hero-light"])
        self.assertIn("孙阔", svgs["hero-light"])
        self.assertIn("CodePulse", svgs["hero-dark"])
        self.assertIn("1Y CONTRIBS", svgs["activity-light"])
        self.assertIn("PyTorch", svgs["stack-light"])

    def test_generated_files_exist_and_parse(self) -> None:
        expected = [
            ROOT / "assets/generated/hero-light.svg",
            ROOT / "assets/generated/hero-dark.svg",
            ROOT / "assets/generated/hero-compact.svg",
            ROOT / "assets/generated/activity-light.svg",
            ROOT / "assets/generated/activity-dark.svg",
            ROOT / "assets/generated/activity-compact.svg",
            ROOT / "assets/logos/stack-light.svg",
            ROOT / "assets/logos/stack-dark.svg",
            ROOT / "assets/logos/stack-compact-light.svg",
            ROOT / "assets/logos/stack-compact-dark.svg",
            ROOT / "assets/monogram.svg",
        ]
        for path in expected:
            with self.subTest(path=str(path)):
                self.assertTrue(path.exists(), f"Missing {path}")
                content = path.read_text(encoding="utf-8")
                ET.fromstring(content)
                if path.parent.name == "logos":
                    ids = __import__("re").findall(r'id="([^"]+)"', content)
                    self.assertEqual(len(ids), len(set(ids)), f"Duplicate SVG IDs in {path.name}")

    def test_sync_username_isolated(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            tmp_root = Path(tmp)
            (tmp_root / "assets").mkdir()
            (tmp_root / "profile.config.json").write_text(
                (ROOT / "profile.config.json").read_text(encoding="utf-8"), encoding="utf-8"
            )
            current = self.config["username"]
            (tmp_root / "README.md").write_text(
                f"https://{current}.github.io/{current}/ and https://github.com/{current}",
                encoding="utf-8",
            )
            old_u, new_u = su.sync_username("sunkuo-ai", root=tmp_root)
            self.assertEqual(old_u, self.config["username"])
            self.assertEqual(new_u, "sunkuo-ai")
            updated_cfg = json.loads((tmp_root / "profile.config.json").read_text(encoding="utf-8"))
            self.assertEqual(updated_cfg["username"], "sunkuo-ai")
            self.assertEqual(updated_cfg["site_url"], "https://sunkuo-ai.github.io/sunkuo-ai")
            self.assertIn("https://sunkuo-ai.github.io/sunkuo-ai/", (tmp_root / "README.md").read_text(encoding="utf-8"))

    def test_readme_contains_no_phone_number(self) -> None:
        readme = (ROOT / "README.md").read_text(encoding="utf-8")
        self.assertIn("15044473987@163.com", readme)
        # Ensure phone is not exposed outside the email address
        cleaned = readme.replace("15044473987@163.com", "")
        self.assertNotIn("15044473987", cleaned)


if __name__ == "__main__":
    unittest.main()
