#!/usr/bin/env python3
"""Update the GitHub username across config, README.md, index.html, and SVGs."""

from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(Path(__file__).resolve().parent))

import generate_profile_cards as gpc  # noqa: E402

USERNAME_RE = re.compile(r"^[A-Za-z0-9](?:[A-Za-z0-9-]{0,37}[A-Za-z0-9])?$")


def sync_username(new_username: str, root: Path = ROOT) -> tuple[str, str]:
    if not USERNAME_RE.match(new_username):
        raise ValueError(f"Invalid GitHub username: {new_username!r}")

    cfg_path = root / "profile.config.json"
    cfg = json.loads(cfg_path.read_text(encoding="utf-8"))
    old_username = cfg["username"]
    old_site = cfg["site_url"].rstrip("/")
    new_site = f"https://{new_username}.github.io/{new_username}"

    cfg["username"] = new_username
    cfg["site_url"] = new_site
    cfg["bio"] = cfg["bio"].replace(f"{old_username}.github.io/{old_username}", f"{new_username}.github.io/{new_username}").replace(f"{old_username}.github.io", f"{new_username}.github.io")
    cfg["bio_compact"] = cfg["bio_compact"].replace(f"{old_username}.github.io/{old_username}", f"{new_username}.github.io/{new_username}").replace(f"{old_username}.github.io", f"{new_username}.github.io")
    for item in cfg.get("highlights", []):
        if f"{old_username}.github.io" in item.get("sub", ""):
            item["sub"] = item["sub"].replace(f"{old_username}.github.io", f"{new_username}.github.io")
    cfg_path.write_text(json.dumps(cfg, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

    replacements = [
        (old_site, new_site),
        (f"{old_username}.github.io/{old_username}", f"{new_username}.github.io/{new_username}"),
        (f"https://github.com/{old_username}", f"https://github.com/{new_username}"),
        (f"@{old_username}", f"@{new_username}"),
    ]

    for rel in ("README.md", "index.html", "assets/site.js"):
        target = root / rel
        if not target.exists():
            continue
        text = target.read_text(encoding="utf-8")
        for src, dst in replacements:
            text = text.replace(src, dst)
        target.write_text(text, encoding="utf-8")

    return old_username, new_username


def main() -> None:
    parser = argparse.ArgumentParser(description="Switch GitHub username across profile & site files.")
    parser.add_argument("username", help="Target GitHub username (e.g. sunkuo-ai)")
    parser.add_argument("--no-regen", action="store_true", help="Skip regenerating SVG assets.")
    args = parser.parse_args()

    old_u, new_u = sync_username(args.username)
    print(f"Updated username: @{old_u} -> @{new_u}")
    if not args.no_regen:
        gpc.generate_all(offline=True, username_override=new_u)
        print("Regenerated all SVG cards.")


if __name__ == "__main__":
    main()
