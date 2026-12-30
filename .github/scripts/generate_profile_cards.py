#!/usr/bin/env python3
"""Generate transparent editorial GitHub profile SVGs (light, dark, compact).

Designed to sit directly on GitHub's native Light (#ffffff) and Dark (#0d1117 /
#22272e) canvases without opaque card boxes or double borders, carrying the
editorial serif typography, terracotta accent, and 3D State Manifold motif.
"""

from __future__ import annotations

import argparse
import html
import json
import math
import os
import subprocess
import urllib.error
import urllib.request
from pathlib import Path
from typing import Any

ROOT = Path(__file__).resolve().parents[2]
CONFIG_PATH = ROOT / "profile.config.json"
GENERATED_DIR = ROOT / "assets" / "generated"
LOGOS_DIR = ROOT / "assets" / "logos"

HIDDEN_LANGS = {"html", "css", "powershell", "makefile", "dockerfile"}
TOP_LANG_LIMIT = 6

FONT_SERIF = "'Iowan Old Style', 'Palatino Linotype', 'Book Antiqua', Georgia, 'Songti SC', 'STSong', serif"
FONT_SANS = "-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Segoe UI', system-ui, sans-serif"
FONT_MONO = "'SF Mono', 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"

PALETTES: dict[str, dict[str, str]] = {
    "light": {
        "fg": "#1f2328",
        "muted": "#59636e",
        "faint": "#6e7781",
        "border": "#d8dee4",
        "border_soft": "#e5e9ee",
        "tile_bg": "#f4f2ed",
        "tile_stroke": "#e5e1d5",
        "accent": "#b24d2e",
        "clay": "#d97757",
        "ink": "#1f2328",
        "glow_opacity": "0.18",
    },
    "dark": {
        "fg": "#e6edf3",
        "muted": "#8b949e",
        "faint": "#7d8590",
        "border": "#30363d",
        "border_soft": "#21262d",
        "tile_bg": "#1c1f24",
        "tile_stroke": "#2d323b",
        "accent": "#e28765",
        "clay": "#e0805e",
        "ink": "#e6edf3",
        "glow_opacity": "0.24",
    },
}

# 14-vertex 3D state manifold geometry (matching the live canvas on the companion site)
MANIFOLD_VERTICES = (
    (0.0, -0.82, 0.92),
    (0.86, -0.72, 0.34),
    (0.54, -0.76, -0.74),
    (-0.56, -0.74, -0.72),
    (-0.86, -0.78, 0.32),
    (0.0, 0.0, 0.0),
    (1.08, 0.04, 0.16),
    (0.42, -0.06, -0.96),
    (-0.82, 0.06, -0.68),
    (-0.98, -0.02, 0.48),
    (0.24, 0.08, 1.02),
    (0.64, 0.78, 0.56),
    (0.06, 0.84, -0.78),
    (-0.74, 0.76, 0.18),
)

MANIFOLD_LATTICE = (
    (0, 1), (1, 2), (2, 3), (3, 4), (4, 0),
    (6, 7), (7, 8), (8, 9), (9, 10), (10, 6),
    (11, 12), (12, 13), (13, 11),
    (0, 10), (1, 6), (2, 7), (3, 8), (4, 9),
    (6, 11), (7, 12), (8, 12), (9, 13), (10, 11),
    (5, 0), (5, 2), (5, 6), (5, 9), (5, 11), (5, 12), (5, 13),
)

MANIFOLD_TRACE = (4, 9, 5, 1, 6, 11)
MANIFOLD_INTERCEPTED = {3, 12}
MANIFOLD_INTERCEPTED_EDGES = ((5, 3), (5, 12))

GRAPHQL_QUERY = """
query($login: String!) {
  user(login: $login) {
    contributionsCollection {
      totalCommitContributions
      restrictedContributionsCount
      totalPullRequestContributions
      totalIssueContributions
      contributionCalendar {
        totalContributions
      }
    }
    pullRequests(states: [OPEN, CLOSED, MERGED]) { totalCount }
    issues { totalCount }
    repositoriesContributedTo(contributionTypes: [COMMIT, ISSUE, PULL_REQUEST, REPOSITORY]) {
      totalCount
    }
    repositories(first: 100, ownerAffiliations: OWNER, isFork: false, privacy: PUBLIC) {
      nodes {
        name
        languages(first: 10, orderBy: {field: SIZE, direction: DESC}) {
          edges {
            size
            node {
              name
              color
            }
          }
        }
      }
    }
  }
}
"""


def load_config(path: Path = CONFIG_PATH) -> dict[str, Any]:
    return json.loads(path.read_text(encoding="utf-8"))


def format_num(n: int) -> str:
    if n >= 10_000:
        return f"{n / 1000:.1f}k"
    return f"{n:,}"


def fetch_github_graphql(username: str, token: str | None = None) -> dict[str, Any]:
    """Fetch live user activity & language stats via GitHub GraphQL API."""
    resolved_token = token or os.environ.get("GITHUB_TOKEN") or os.environ.get("GH_TOKEN")
    if resolved_token:
        payload = json.dumps({
            "query": GRAPHQL_QUERY,
            "variables": {"login": username},
        }).encode("utf-8")
        req = urllib.request.Request(
            "https://api.github.com/graphql",
            data=payload,
            headers={
                "Authorization": f"Bearer {resolved_token}",
                "Content-Type": "application/json",
                "User-Agent": f"{username}-profile-generator",
            },
            method="POST",
        )
        with urllib.request.urlopen(req, timeout=30) as resp:
            gql = json.loads(resp.read().decode("utf-8"))
    else:
        raw = subprocess.check_output(
            ["gh", "api", "graphql", "-f", f"query={GRAPHQL_QUERY}", "-f", f"login={username}"],
            text=True,
            timeout=30,
        )
        gql = json.loads(raw)

    if gql.get("errors") or not gql.get("data", {}).get("user"):
        raise RuntimeError(f"Failed to read GitHub statistics for @{username}: {gql.get('errors')}")
    return gql["data"]["user"]


def aggregate_languages(user: dict[str, Any]) -> list[tuple[str, str, float]]:
    totals: dict[str, int] = {}
    colors: dict[str, str] = {}
    for repo in user.get("repositories", {}).get("nodes", []):
        for edge in repo.get("languages", {}).get("edges", []):
            name = edge["node"]["name"]
            if name.lower() in HIDDEN_LANGS:
                continue
            totals[name] = totals.get(name, 0) + int(edge["size"])
            if name not in colors:
                colors[name] = edge["node"].get("color") or "#8b949e"

    ranked = sorted(totals.items(), key=lambda kv: kv[1], reverse=True)[:TOP_LANG_LIMIT]
    grand_total = sum(size for _, size in ranked) or 1
    return [(name, colors[name], (size / grand_total) * 100.0) for name, size in ranked]


def normalize_stats(
    user: dict[str, Any] | None,
    config: dict[str, Any],
) -> tuple[dict[str, int], list[tuple[str, str, float]]]:
    fb = config["fallback_stats"]
    fallback_langs = [(item["name"], item["color"], float(item["pct"])) for item in fb["languages"]]

    if user is None:
        return (
            {
                "commits_1y": int(fb["commits_1y"]),
                "pull_requests": int(fb["pull_requests"]),
                "issues": int(fb["issues"]),
                "contributed_repos": int(fb["contributed_repos"]),
                "total_contributions_1y": int(fb["total_contributions_1y"]),
            },
            fallback_langs,
        )

    cc = user["contributionsCollection"]
    commits_1y = int(cc.get("totalCommitContributions", 0))
    restricted = int(cc.get("restrictedContributionsCount", 0))
    pr_contribs = int(cc.get("totalPullRequestContributions", 0))
    issue_contribs = int(cc.get("totalIssueContributions", 0))
    cal_total = int(
        cc.get("contributionCalendar", {}).get("totalContributions")
        or (commits_1y + restricted + pr_contribs + issue_contribs)
    )
    langs = aggregate_languages(user) or fallback_langs
    return (
        {
            "commits_1y": commits_1y + restricted,
            "pull_requests": int(user["pullRequests"]["totalCount"]),
            "issues": int(user["issues"]["totalCount"]),
            "contributed_repos": int(user["repositoriesContributedTo"]["totalCount"]),
            "total_contributions_1y": cal_total,
        },
        langs,
    )


def project_manifold(cx: float, cy: float, radius: float) -> list[tuple[float, float, float]]:
    ax, ay = 0.34, -0.58
    cos_y, sin_y = math.cos(ay), math.sin(ay)
    cos_x, sin_x = math.cos(ax), math.sin(ax)
    fov = 4.2
    projected = []
    for vx, vy, vz in MANIFOLD_VERTICES:
        x1 = vx * cos_y - vz * sin_y
        z1 = vx * sin_y + vz * cos_y
        y2 = vy * cos_x - z1 * sin_x
        z2 = vy * sin_x + z1 * cos_x
        scale = fov / (fov + z2 + 1.15)
        projected.append((cx + x1 * radius * scale, cy + y2 * radius * scale, z2))
    return projected


def render_manifold_svg(cx: float, cy: float, radius: float, palette: dict[str, str]) -> str:
    pts = project_manifold(cx, cy, radius)
    trace_set = set(MANIFOLD_TRACE)
    parts = [
        f'    <ellipse cx="{cx:.1f}" cy="{cy:.1f}" rx="{radius * 0.96:.1f}" ry="{radius * 0.32:.1f}" '
        f'fill="none" stroke="{palette["ink"]}" stroke-opacity="0.14" stroke-dasharray="2 5" />'
    ]
    ordered_edges = sorted(
        MANIFOLD_LATTICE,
        key=lambda pair: (pts[pair[0]][2] + pts[pair[1]][2]) * 0.5,
        reverse=True,
    )
    for a, b in ordered_edges:
        depth = max(0.18, min(1.0, (1.4 - (pts[a][2] + pts[b][2]) * 0.5) / 2.5))
        opacity = 0.08 + depth * 0.13
        width = 0.8 + depth * 0.3
        parts.append(
            f'    <line x1="{pts[a][0]:.1f}" y1="{pts[a][1]:.1f}" x2="{pts[b][0]:.1f}" y2="{pts[b][1]:.1f}" '
            f'stroke="{palette["ink"]}" stroke-opacity="{opacity:.2f}" stroke-width="{width:.2f}" />'
        )
    for a, b in MANIFOLD_INTERCEPTED_EDGES:
        parts.append(
            f'    <line x1="{pts[a][0]:.1f}" y1="{pts[a][1]:.1f}" x2="{pts[b][0]:.1f}" y2="{pts[b][1]:.1f}" '
            f'stroke="{palette["clay"]}" stroke-opacity="0.48" stroke-dasharray="3 4" stroke-width="1.15" />'
        )
    for a, b in zip(MANIFOLD_TRACE, MANIFOLD_TRACE[1:]):
        depth = max(0.35, min(1.0, (1.45 - (pts[a][2] + pts[b][2]) * 0.5) / 2.4))
        opacity = 0.60 + depth * 0.35
        width = 1.45 + depth * 0.55
        parts.append(
            f'    <line x1="{pts[a][0]:.1f}" y1="{pts[a][1]:.1f}" x2="{pts[b][0]:.1f}" y2="{pts[b][1]:.1f}" '
            f'stroke="{palette["clay"]}" stroke-opacity="{opacity:.2f}" stroke-width="{width:.2f}" stroke-linecap="round" />'
        )
    for idx, (px, py, pz) in sorted(enumerate(pts), key=lambda item: item[1][2], reverse=True):
        depth = max(0.25, min(1.0, (1.5 - pz) / 2.6))
        if idx in trace_set:
            r = 2.6 + depth * 1.0
            parts.append(
                f'    <circle cx="{px:.1f}" cy="{py:.1f}" r="{r + 2.8:.1f}" '
                f'fill="{palette["clay"]}" fill-opacity="{palette["glow_opacity"]}" />'
            )
            parts.append(f'    <circle cx="{px:.1f}" cy="{py:.1f}" r="{r:.1f}" fill="{palette["clay"]}" />')
        elif idx in MANIFOLD_INTERCEPTED:
            r = 3.2 + depth * 0.5
            parts.append(
                f'    <circle cx="{px:.1f}" cy="{py:.1f}" r="{r:.1f}" fill="none" '
                f'stroke="{palette["clay"]}" stroke-width="1.35" />'
            )
        else:
            r = 1.5 + depth * 0.75
            opacity = 0.24 + depth * 0.30
            parts.append(
                f'    <circle cx="{px:.1f}" cy="{py:.1f}" r="{r:.1f}" '
                f'fill="{palette["ink"]}" fill-opacity="{opacity:.2f}" />'
            )
    return "\n".join(parts)


def render_hero_svg(config: dict[str, Any], theme: str) -> str:
    p = PALETTES[theme]
    h = config["highlights"]
    manifold = render_manifold_svg(728.0, 92.0, 86.0, p)
    name_en = html.escape(config["name_en"])
    name_zh = html.escape(config["name_zh"])
    role = html.escape(config["role"])
    eyebrow = html.escape(config["eyebrow"])
    bio = html.escape(config["bio"])
    caption = html.escape(config["manifold_caption"])

    col_positions = [2, 202, 398]
    dividers = [184, 380]
    cols_svg: list[str] = []
    for i, item in enumerate(h[:3]):
        x = col_positions[i]
        sub_cls = "sub-accent" if item.get("accent") else "sub"
        if i > 0:
            cols_svg.append(f'  <line x1="{dividers[i - 1]}" y1="142" x2="{dividers[i - 1]}" y2="187" stroke="{p["border"]}" />')
        cols_svg.append(
            f'  <g transform="translate({x}, 150)">\n'
            f'    <text x="0" y="0" class="idx">{html.escape(item["idx"])}</text>\n'
            f'    <text x="0" y="18" class="metric">{html.escape(item["metric"])}</text>\n'
            f'    <text x="0" y="34" class="{sub_cls}">{html.escape(item["sub"])}</text>\n'
            f'  </g>'
        )

    return f'''<svg xmlns="http://www.w3.org/2000/svg" width="860" height="202" viewBox="0 0 860 202" fill="none" role="img" aria-label="{name_en} · {name_zh} — {role}">
  <title>{name_en} · {name_zh} — {role}</title>
  <style>
    .eyebrow {{ font: 500 10.5px {FONT_MONO}; letter-spacing: 0.08em; fill: {p["accent"]}; }}
    .name {{ font: 600 37px {FONT_SERIF}; letter-spacing: -0.025em; fill: {p["fg"]}; }}
    .name-dot {{ font: 600 37px {FONT_SANS}; fill: {p["clay"]}; }}
    .name-zh {{ font: 400 16px {FONT_SERIF}; fill: {p["faint"]}; }}
    .role {{ font: 500 17px {FONT_SERIF}; letter-spacing: -0.01em; fill: {p["fg"]}; }}
    .bio {{ font: 400 12.5px {FONT_SANS}; fill: {p["muted"]}; }}
    .idx {{ font: 500 9.5px {FONT_MONO}; letter-spacing: 0.1em; fill: {p["accent"]}; }}
    .metric {{ font: 600 13px {FONT_SANS}; fill: {p["fg"]}; font-variant-numeric: tabular-nums; }}
    .sub {{ font: 400 10.5px {FONT_SANS}; fill: {p["muted"]}; }}
    .sub-accent {{ font: 500 10.5px {FONT_MONO}; fill: {p["accent"]}; }}
    .caption {{ font: 500 8.5px {FONT_MONO}; letter-spacing: 0.1em; fill: {p["faint"]}; }}
  </style>
  <text x="2" y="18" class="eyebrow">{eyebrow}</text>
  <text x="2" y="61" class="name">{name_en}<tspan class="name-dot">.</tspan><tspan dx="12" class="name-zh">{name_zh}</tspan></text>
  <text x="2" y="89" class="role">{role}</text>
  <text x="2" y="112" class="bio">{bio}</text>

  <line x1="2" y1="132" x2="554" y2="132" stroke="{p["border"]}" />
{chr(10).join(cols_svg)}

  <g aria-hidden="true">
{manifold}
    <text x="728" y="189" text-anchor="middle" class="caption">{caption}</text>
  </g>
  <line x1="0" y1="201" x2="860" y2="201" stroke="{p["border"]}" />
</svg>
'''


def render_compact_hero(config: dict[str, Any]) -> str:
    lp, dp = PALETTES["light"], PALETTES["dark"]
    h = config["highlights"]
    name_en = html.escape(config["name_en"])
    name_zh = html.escape(config["name_zh"])
    role = html.escape(config["role"])
    eyebrow = html.escape(config["eyebrow"])
    bio = html.escape(config["bio_compact"])
    portfolio_sub = html.escape(h[2]["sub"])

    return f'''<svg xmlns="http://www.w3.org/2000/svg" width="420" height="186" viewBox="0 0 420 186" fill="none" role="img" aria-label="{name_en} · {name_zh} — {role}">
  <title>{name_en} · {name_zh} — {role}</title>
  <style>
    .rule {{ stroke: {lp["border"]}; }}
    .eyebrow {{ font: 500 9.5px {FONT_MONO}; letter-spacing: 0.08em; fill: {lp["accent"]}; }}
    .name {{ font: 600 30px {FONT_SERIF}; letter-spacing: -0.025em; fill: {lp["fg"]}; }}
    .name-dot {{ font: 600 30px {FONT_SANS}; fill: {lp["clay"]}; }}
    .name-zh {{ font: 400 14px {FONT_SERIF}; fill: {lp["faint"]}; }}
    .role {{ font: 500 14.5px {FONT_SERIF}; fill: {lp["fg"]}; }}
    .bio {{ font: 400 11.5px {FONT_SANS}; fill: {lp["muted"]}; }}
    .idx {{ font: 500 9px {FONT_MONO}; letter-spacing: 0.1em; fill: {lp["accent"]}; }}
    .metric {{ font: 600 13px {FONT_SANS}; fill: {lp["fg"]}; font-variant-numeric: tabular-nums; }}
    .sub {{ font: 400 10.5px {FONT_SANS}; fill: {lp["muted"]}; }}
    .sub-accent {{ font: 500 10.5px {FONT_MONO}; fill: {lp["accent"]}; }}
    @media (prefers-color-scheme: dark) {{
      .rule {{ stroke: {dp["border"]}; }}
      .eyebrow, .idx, .sub-accent {{ fill: {dp["accent"]}; }}
      .name, .role, .metric {{ fill: {dp["fg"]}; }}
      .name-dot {{ fill: {dp["clay"]}; }}
      .name-zh {{ fill: {dp["faint"]}; }}
      .bio, .sub {{ fill: {dp["muted"]}; }}
    }}
  </style>
  <text x="2" y="16" class="eyebrow">{eyebrow}</text>
  <text x="2" y="53" class="name">{name_en}<tspan class="name-dot">.</tspan><tspan dx="10" class="name-zh">{name_zh}</tspan></text>
  <text x="2" y="78" class="role">{role}</text>
  <text x="2" y="99" class="bio">{bio}</text>
  <line class="rule" x1="2" y1="116" x2="418" y2="116" />
  <g transform="translate(2, 134)">
    <text x="0" y="0" class="idx">01</text>
    <text x="0" y="18" class="metric">{html.escape(h[0]["metric"])}</text>
    <text x="0" y="34" class="sub">{html.escape(h[0]["sub"])}</text>
  </g>
  <line class="rule" x1="208" y1="126" x2="208" y2="171" />
  <g transform="translate(226, 134)">
    <text x="0" y="0" class="idx">02</text>
    <text x="0" y="18" class="metric">{html.escape(h[1]["metric"])}</text>
    <text x="0" y="34" class="sub-accent">{portfolio_sub}</text>
  </g>
  <line class="rule" x1="0" y1="185" x2="420" y2="185" />
</svg>
'''


def render_activity_svg(
    username: str,
    stats: dict[str, int],
    langs: list[tuple[str, str, float]],
    theme: str,
) -> str:
    p = PALETTES[theme]
    rows = (
        ("Commits (1y)", format_num(stats["commits_1y"])),
        ("Pull Requests", format_num(stats["pull_requests"])),
        ("Issues", format_num(stats["issues"])),
        ("Contributed Repos", format_num(stats["contributed_repos"])),
    )

    row_svg = []
    for idx, (label, val) in enumerate(rows):
        y = 54 + idx * 25
        if idx > 0:
            row_svg.append(
                f'  <line x1="2" y1="{y - 16}" x2="256" y2="{y - 16}" stroke="{p["border_soft"]}" />'
            )
        row_svg.append(
            f'  <circle cx="6" cy="{y - 4}" r="2" fill="{p["clay"]}" />\n'
            f'  <text x="18" y="{y}" class="label">{html.escape(label)}</text>\n'
            f'  <text x="256" y="{y}" text-anchor="end" class="value">{html.escape(val)}</text>'
        )

    bar_x, bar_y, bar_w, bar_h = 460, 42, 398, 6
    bar_segments = []
    cur_x = float(bar_x)
    for idx, (_name, color, pct) in enumerate(langs):
        seg_w = (bar_w - (cur_x - bar_x)) if idx == len(langs) - 1 else (bar_w * pct / 100.0)
        bar_segments.append(
            f'    <rect x="{cur_x:.2f}" y="{bar_y}" width="{max(seg_w, 0.5):.2f}" height="{bar_h}" fill="{color}" />'
        )
        cur_x += seg_w

    legend_items = []
    for idx, (name, color, pct) in enumerate(langs):
        col = idx % 2
        row = idx // 2
        lx = 460 + col * 210
        rx = lx + 188
        ly = 74 + row * 26
        if col == 0 and row > 0:
            legend_items.append(
                f'  <line x1="460" y1="{ly - 17}" x2="858" y2="{ly - 17}" stroke="{p["border_soft"]}" />'
            )
        legend_items.append(
            f'  <circle cx="{lx + 4}" cy="{ly - 4}" r="3.6" fill="{color}" />\n'
            f'  <text x="{lx + 15}" y="{ly}" class="lang">{html.escape(name)}</text>\n'
            f'  <text x="{rx}" y="{ly}" text-anchor="end" class="pct">{pct:.1f}%</text>'
        )

    cx, cy = 342, 88
    ring_val = format_num(stats["total_contributions_1y"])
    return f'''<svg xmlns="http://www.w3.org/2000/svg" width="860" height="150" viewBox="0 0 860 150" fill="none" role="img" aria-label="GitHub Activity and Most Used Languages for {html.escape(username)}">
  <title>GitHub Activity &amp; Languages for {html.escape(username)}</title>
  <style>
    .eyebrow {{ font: 500 9.5px {FONT_MONO}; letter-spacing: 0.09em; fill: {p["accent"]}; }}
    .meta {{ font: 400 9.5px {FONT_MONO}; fill: {p["faint"]}; }}
    .label {{ font: 500 12px {FONT_SANS}; fill: {p["muted"]}; }}
    .value {{ font: 600 12px {FONT_MONO}; fill: {p["fg"]}; font-variant-numeric: tabular-nums; }}
    .ring-num {{ font: 600 23px {FONT_SERIF}; fill: {p["fg"]}; font-variant-numeric: tabular-nums; }}
    .ring-sub {{ font: 500 7.4px {FONT_MONO}; letter-spacing: 0.06em; fill: {p["accent"]}; }}
    .lang {{ font: 600 12px {FONT_SANS}; fill: {p["fg"]}; }}
    .pct {{ font: 500 11.5px {FONT_MONO}; fill: {p["muted"]}; font-variant-numeric: tabular-nums; }}
  </style>
  <defs>
    <clipPath id="lang-bar-clip">
      <rect x="{bar_x}" y="{bar_y}" width="{bar_w}" height="{bar_h}" rx="3" />
    </clipPath>
  </defs>
  <line x1="0" y1="0.5" x2="860" y2="0.5" stroke="{p["border"]}" />
  <text x="2" y="24" class="eyebrow">01 / GITHUB ACTIVITY</text>
  <text x="414" y="24" text-anchor="end" class="meta">@{html.escape(username)}</text>
{chr(10).join(row_svg)}
  <g>
    <circle cx="{cx}" cy="{cy}" r="43" fill="none" stroke="{p["border"]}" stroke-dasharray="2 4" stroke-width="1" />
    <circle cx="{cx}" cy="{cy}" r="36" fill="none" stroke="{p["clay"]}" stroke-width="2.2" />
    <text x="{cx}" y="{cy + 1}" text-anchor="middle" class="ring-num">{html.escape(ring_val)}</text>
    <text x="{cx}" y="{cy + 14}" text-anchor="middle" class="ring-sub">1Y CONTRIBS</text>
  </g>

  <line x1="438" y1="14" x2="438" y2="136" stroke="{p["border"]}" />

  <text x="460" y="24" class="eyebrow">02 / LANGUAGES</text>
  <text x="858" y="24" text-anchor="end" class="meta">PUBLIC REPOS</text>
  <g clip-path="url(#lang-bar-clip)">
{chr(10).join(bar_segments)}
  </g>
{chr(10).join(legend_items)}
  <line x1="0" y1="149.5" x2="860" y2="149.5" stroke="{p["border"]}" />
</svg>
'''


def render_compact_activity(
    username: str,
    stats: dict[str, int],
    langs: list[tuple[str, str, float]],
) -> str:
    lp, dp = PALETTES["light"], PALETTES["dark"]
    rows = (
        ("Commits (1y)", format_num(stats["commits_1y"])),
        ("Pull Requests", format_num(stats["pull_requests"])),
        ("Issues", format_num(stats["issues"])),
        ("Contributed Repos", format_num(stats["contributed_repos"])),
    )

    row_svg = []
    for idx, (label, val) in enumerate(rows):
        y = 52 + idx * 23
        if idx > 0:
            row_svg.append(f'  <line class="rule-soft" x1="2" y1="{y - 15}" x2="256" y2="{y - 15}" />')
        row_svg.append(
            f'  <circle class="dot" cx="6" cy="{y - 4}" r="2" />\n'
            f'  <text x="17" y="{y}" class="label">{html.escape(label)}</text>\n'
            f'  <text x="256" y="{y}" text-anchor="end" class="value">{html.escape(val)}</text>'
        )

    bar_x, bar_y, bar_w, bar_h = 2, 178, 416, 6
    bar_segments = []
    cur_x = float(bar_x)
    for idx, (_name, color, pct) in enumerate(langs):
        seg_w = (bar_w - (cur_x - bar_x)) if idx == len(langs) - 1 else (bar_w * pct / 100.0)
        bar_segments.append(
            f'    <rect x="{cur_x:.2f}" y="{bar_y}" width="{max(seg_w, 0.5):.2f}" height="{bar_h}" fill="{color}" />'
        )
        cur_x += seg_w

    legend_items = []
    for idx, (name, color, pct) in enumerate(langs):
        col = idx % 2
        row = idx // 2
        lx = 2 + col * 218
        rx = lx + 198
        ly = 208 + row * 24
        if col == 0 and row > 0:
            legend_items.append(f'  <line class="rule-soft" x1="2" y1="{ly - 16}" x2="418" y2="{ly - 16}" />')
        legend_items.append(
            f'  <circle cx="{lx + 4}" cy="{ly - 4}" r="3.4" fill="{color}" />\n'
            f'  <text x="{lx + 14}" y="{ly}" class="lang">{html.escape(name)}</text>\n'
            f'  <text x="{rx}" y="{ly}" text-anchor="end" class="pct">{pct:.1f}%</text>'
        )

    ring_val = format_num(stats["total_contributions_1y"])
    return f'''<svg xmlns="http://www.w3.org/2000/svg" width="420" height="272" viewBox="0 0 420 272" fill="none" role="img" aria-label="GitHub Activity and Most Used Languages for {html.escape(username)}">
  <title>GitHub Activity &amp; Languages</title>
  <style>
    .rule {{ stroke: {lp["border"]}; }}
    .rule-soft {{ stroke: {lp["border_soft"]}; }}
    .orbit {{ stroke: {lp["border"]}; }}
    .ring {{ stroke: {lp["clay"]}; }}
    .dot {{ fill: {lp["clay"]}; }}
    .eyebrow {{ font: 500 9.5px {FONT_MONO}; letter-spacing: 0.09em; fill: {lp["accent"]}; }}
    .meta {{ font: 400 9.5px {FONT_MONO}; fill: {lp["faint"]}; }}
    .label {{ font: 500 12px {FONT_SANS}; fill: {lp["muted"]}; }}
    .value {{ font: 600 12px {FONT_MONO}; fill: {lp["fg"]}; font-variant-numeric: tabular-nums; }}
    .ring-num {{ font: 600 22px {FONT_SERIF}; fill: {lp["fg"]}; font-variant-numeric: tabular-nums; }}
    .ring-sub {{ font: 500 7.0px {FONT_MONO}; letter-spacing: 0.06em; fill: {lp["accent"]}; }}
    .lang {{ font: 600 12px {FONT_SANS}; fill: {lp["fg"]}; }}
    .pct {{ font: 500 11px {FONT_MONO}; fill: {lp["muted"]}; font-variant-numeric: tabular-nums; }}
    @media (prefers-color-scheme: dark) {{
      .rule {{ stroke: {dp["border"]}; }}
      .rule-soft {{ stroke: {dp["border_soft"]}; }}
      .orbit {{ stroke: {dp["border"]}; }}
      .ring {{ stroke: {dp["clay"]}; }}
      .dot {{ fill: {dp["clay"]}; }}
      .eyebrow, .ring-sub {{ fill: {dp["accent"]}; }}
      .meta {{ fill: {dp["faint"]}; }}
      .label, .pct {{ fill: {dp["muted"]}; }}
      .value, .ring-num, .lang {{ fill: {dp["fg"]}; }}
    }}
  </style>
  <defs>
    <clipPath id="compact-lang-bar-clip">
      <rect x="{bar_x}" y="{bar_y}" width="{bar_w}" height="{bar_h}" rx="3" />
    </clipPath>
  </defs>
  <line class="rule" x1="0" y1="0.5" x2="420" y2="0.5" />
  <text x="2" y="23" class="eyebrow">01 / GITHUB ACTIVITY</text>
  <text x="418" y="23" text-anchor="end" class="meta">@{html.escape(username)}</text>
{chr(10).join(row_svg)}
  <g>
    <circle class="orbit" cx="348" cy="84" r="41" fill="none" stroke-dasharray="2 4" stroke-width="1" />
    <circle class="ring" cx="348" cy="84" r="34" fill="none" stroke-width="2.2" />
    <text x="348" y="85" text-anchor="middle" class="ring-num">{html.escape(ring_val)}</text>
    <text x="348" y="98" text-anchor="middle" class="ring-sub">1Y CONTRIBS</text>
  </g>

  <line class="rule" x1="0" y1="140" x2="420" y2="140" />
  <text x="2" y="162" class="eyebrow">02 / LANGUAGES</text>
  <text x="418" y="162" text-anchor="end" class="meta">PUBLIC REPOS</text>
  <g clip-path="url(#compact-lang-bar-clip)">
{chr(10).join(bar_segments)}
  </g>
{chr(10).join(legend_items)}
  <line class="rule" x1="0" y1="271.5" x2="420" y2="271.5" />
</svg>
'''


# 12 curated editorial icons matching Kuo Sun's LLM / Agent / Systems stack.
# Each icon renders cleanly in a 24x24 local coordinate box inside a 44x44 rounded editorial tile.
STACK_ITEMS: tuple[tuple[str, str, str], ...] = (
    (
        "Python",
        "#3776AB",
        '<path d="M12 3c-3.5 0-3.3 1.5-3.3 1.5v1.6h3.4v.6H7.3S5 6.4 5 10s2 3.5 2 3.5h1.2v-1.7s-.1-2 2-2h3.4s1.9 0 1.9-1.9V4.8S15.8 3 12 3zm-1.9 1.1a.65.65 0 1 1 0 1.3.65.65 0 0 1 0-1.3z" fill="#3776AB"/>'
        '<path d="M12 21c3.5 0 3.3-1.5 3.3-1.5v-1.6h-3.4v-.6h4.8s2.3.3 2.3-3.3-2-3.5-2-3.5h-1.2v1.7s.1 2-2 2h-3.4s-1.9 0-1.9 1.9v3.1S8.2 21 12 21zm1.9-1.1a.65.65 0 1 1 0-1.3.65.65 0 0 1 0 1.3z" fill="#E6B422"/>',
    ),
    (
        "PyTorch",
        "#EE4C2C",
        '<path d="M16.2 7.8a6 6 0 1 1-8.4 0L12 3.6l1.3 1.3-4.2 4.2a4.2 4.2 0 1 0 5.9 0l1.2-1.3z" fill="#EE4C2C"/>'
        '<circle cx="14.5" cy="6.2" r="1.15" fill="#EE4C2C"/>',
    ),
    (
        "Transformer",
        "#B24D2E",
        '<circle cx="6.5" cy="6.5" r="1.7" fill="currentColor"/><circle cx="12" cy="6.5" r="1.7" fill="#D97757"/><circle cx="17.5" cy="6.5" r="1.7" fill="currentColor"/>'
        '<circle cx="6.5" cy="17.5" r="1.7" fill="currentColor"/><circle cx="12" cy="17.5" r="1.7" fill="currentColor"/><circle cx="17.5" cy="17.5" r="1.7" fill="#D97757"/>'
        '<path d="M6.5 8.3v7.4M12 8.3v7.4M17.5 8.3v7.4M7.7 7.8l8.6 8.4M16.3 7.8l-8.6 8.4" stroke="currentColor" stroke-opacity="0.45" stroke-width="1.1"/>'
        '<path d="M12 8.3l5.1 7.6" stroke="#D97757" stroke-width="1.5"/>',
    ),
    (
        "DeepSpeed",
        "#0078D4",
        '<path d="M13.5 3.2L6.8 12.6h4.6l-1 8.2 6.8-9.4h-4.6l.9-8.2z" fill="#0078D4"/>',
    ),
    (
        "vLLM",
        "#E5A00D",
        '<path d="M4.8 6.5l5.4 11h1.9L19.2 6.5h-2.6l-4.5 7.4-2.1-7.4H4.8z" fill="#D97757"/>'
        '<path d="M13.5 6.5l-2.3 4.2 1.4 2.8 4-7h-3.1z" fill="#3B82F6"/>',
    ),
    (
        "MoE·LoRA",
        "#C85A32",
        '<rect x="4" y="5" width="4.5" height="14" rx="1.4" stroke="currentColor" stroke-width="1.5"/>'
        '<rect x="15.5" y="5" width="4.5" height="14" rx="1.4" stroke="#D97757" stroke-width="1.5"/>'
        '<path d="M8.8 9l6.4 3M8.8 15l6.4-3" stroke="#D97757" stroke-width="1.5" stroke-linecap="round"/>'
        '<circle cx="12" cy="12" r="1.8" fill="#D97757"/>',
    ),
    (
        "LangChain",
        "#1C7C54",
        '<path d="M9.6 14.4l-1.9 1.9a3 3 0 0 1-4.2-4.2l2.6-2.6a3 3 0 0 1 4.2 0" stroke="#1C7C54" stroke-width="1.8" stroke-linecap="round"/>'
        '<path d="M14.4 9.6l1.9-1.9a3 3 0 1 1 4.2 4.2l-2.6 2.6a3 3 0 0 1-4.2 0" stroke="#1C7C54" stroke-width="1.8" stroke-linecap="round"/>'
        '<path d="M9.4 14.6l5.2-5.2" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>',
    ),
    (
        "MCP",
        "#D97757",
        '<path d="M5.5 14.5l5-5a2.3 2.3 0 0 1 3.3 3.3l-3.3 3.3" stroke="#D97757" stroke-width="1.7" stroke-linecap="round"/>'
        '<path d="M9 18l5.8-5.8a2.3 2.3 0 0 1 3.3 3.3L14.5 19" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>'
        '<circle cx="7.5" cy="7.5" r="1.8" stroke="#D97757" stroke-width="1.5"/>',
    ),
    (
        "RAG",
        "#6366F1",
        '<rect x="5" y="4.5" width="9.5" height="12.5" rx="1.8" stroke="currentColor" stroke-width="1.5"/>'
        '<path d="M7.6 8.2h4.4M7.6 11h4.4M7.6 13.8h2.6" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.3" stroke-linecap="round"/>'
        '<circle cx="15.8" cy="15.8" r="3.1" fill="none" stroke="#6366F1" stroke-width="1.7"/>'
        '<path d="M18.1 18.1l2 2" stroke="#6366F1" stroke-width="1.8" stroke-linecap="round"/>',
    ),
    (
        "Docker",
        "#2496ED",
        '<rect x="6" y="9.2" width="2.5" height="2.4" rx=".4" fill="#2496ED"/><rect x="9.3" y="9.2" width="2.5" height="2.4" rx=".4" fill="#2496ED"/>'
        '<rect x="12.6" y="9.2" width="2.5" height="2.4" rx=".4" fill="#2496ED"/><rect x="9.3" y="6.1" width="2.5" height="2.4" rx=".4" fill="#2496ED"/>'
        '<rect x="12.6" y="6.1" width="2.5" height="2.4" rx=".4" fill="#2496ED"/>'
        '<path d="M4.2 12.6h13.5c.9 0 1.8-.3 2.3-1 .3.8.2 1.9-.3 2.6-1 1.6-3.1 3.3-7.6 3.3-4.6 0-7.4-2.1-7.9-4.9z" fill="#2496ED"/>',
    ),
    (
        "Linux",
        "#59636E",
        '<rect x="4" y="5" width="16" height="14" rx="2.5" stroke="currentColor" stroke-width="1.6"/>'
        '<path d="M7.5 10l2.6 2-2.6 2M11.8 14.3h4.2" stroke="#D97757" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>',
    ),
    (
        "Git",
        "#F05032",
        '<circle cx="7.5" cy="6.8" r="2" stroke="#F05032" stroke-width="1.7"/>'
        '<circle cx="7.5" cy="17.2" r="2" stroke="#F05032" stroke-width="1.7"/>'
        '<circle cx="16.5" cy="12" r="2" stroke="#F05032" stroke-width="1.7"/>'
        '<path d="M7.5 8.9v6.2M9.5 7.4c3.4.6 5.2 1.8 5.9 3.1" stroke="#F05032" stroke-width="1.7" stroke-linecap="round"/>',
    ),
)


def render_stack_svg(theme: str, compact: bool = False) -> str:
    p = PALETTES[theme]
    names = ", ".join(item[0] for item in STACK_ITEMS)

    if not compact:
        width, height = 860, 92
        tile_w, tile_h = 54, 44
        gap = (856 - len(STACK_ITEMS) * tile_w) / (len(STACK_ITEMS) - 1)
        tiles: list[str] = []
        for idx, (label, _color, glyph) in enumerate(STACK_ITEMS):
            tx = 2.0 + idx * (tile_w + gap)
            ty = 26.0
            gx = tx + (tile_w - 24) / 2.0
            gy = ty + (tile_h - 24) / 2.0
            tiles.append(
                f'  <g color="{p["fg"]}">\n'
                f'    <rect x="{tx:.1f}" y="{ty:.1f}" width="{tile_w}" height="{tile_h}" rx="11" '
                f'fill="{p["tile_bg"]}" stroke="{p["tile_stroke"]}" stroke-width="1" />\n'
                f'    <g transform="translate({gx:.1f}, {gy:.1f})">{glyph}</g>\n'
                f'    <text x="{tx + tile_w / 2:.1f}" y="84" text-anchor="middle" class="chip">{html.escape(label)}</text>\n'
                f'  </g>'
            )
    else:
        width, height = 420, 162
        cols = 6
        tile_w, tile_h = 58, 42
        gap_x = (416 - cols * tile_w) / (cols - 1)
        row_h = 68
        tiles = []
        for idx, (label, _color, glyph) in enumerate(STACK_ITEMS):
            col = idx % cols
            row = idx // cols
            tx = 2.0 + col * (tile_w + gap_x)
            ty = 26.0 + row * row_h
            gx = tx + (tile_w - 24) / 2.0
            gy = ty + (tile_h - 24) / 2.0
            tiles.append(
                f'  <g color="{p["fg"]}">\n'
                f'    <rect x="{tx:.1f}" y="{ty:.1f}" width="{tile_w}" height="{tile_h}" rx="10" '
                f'fill="{p["tile_bg"]}" stroke="{p["tile_stroke"]}" stroke-width="1" />\n'
                f'    <g transform="translate({gx:.1f}, {gy:.1f})">{glyph}</g>\n'
                f'    <text x="{tx + tile_w / 2:.1f}" y="{ty + tile_h + 14:.1f}" text-anchor="middle" class="chip">{html.escape(label)}</text>\n'
                f'  </g>'
            )

    return f'''<svg xmlns="http://www.w3.org/2000/svg" width="{width}" height="{height}" viewBox="0 0 {width} {height}" fill="none" role="img" aria-label="Tech Stack: {html.escape(names)}">
  <title>Tech Stack</title>
  <style>
    .eyebrow {{ font: 500 9.5px {FONT_MONO}; letter-spacing: 0.09em; fill: {p["accent"]}; }}
    .meta {{ font: 400 9.5px {FONT_MONO}; fill: {p["faint"]}; }}
    .chip {{ font: 500 8.5px {FONT_MONO}; fill: {p["muted"]}; }}
  </style>
  <text x="2" y="14" class="eyebrow">03 / TECH STACK</text>
  <text x="{width - 2}" y="14" text-anchor="end" class="meta">LLM · AGENTS · SYSTEMS</text>
{chr(10).join(tiles)}
</svg>
'''


def generate_all(
    offline: bool = False,
    allow_fallback: bool = True,
    username_override: str | None = None,
) -> dict[str, Any]:
    config = load_config()
    username = username_override or os.environ.get("GITHUB_USERNAME") or config["username"]

    user_data: dict[str, Any] | None = None
    source = "fallback"
    if not offline:
        try:
            user_data = fetch_github_graphql(username)
            source = "github-graphql"
        except (urllib.error.URLError, subprocess.SubprocessError, OSError, RuntimeError) as exc:
            if not allow_fallback:
                raise
            print(f"[warn] Could not fetch live GitHub stats for @{username} ({exc}); using fallback stats.")

    stats, langs = normalize_stats(user_data, config)

    GENERATED_DIR.mkdir(parents=True, exist_ok=True)
    LOGOS_DIR.mkdir(parents=True, exist_ok=True)

    for theme in ("light", "dark"):
        (GENERATED_DIR / f"hero-{theme}.svg").write_text(
            render_hero_svg(config, theme), encoding="utf-8"
        )
        (GENERATED_DIR / f"activity-{theme}.svg").write_text(
            render_activity_svg(username, stats, langs, theme), encoding="utf-8"
        )
        (LOGOS_DIR / f"stack-{theme}.svg").write_text(
            render_stack_svg(theme, compact=False), encoding="utf-8"
        )
        (LOGOS_DIR / f"stack-compact-{theme}.svg").write_text(
            render_stack_svg(theme, compact=True), encoding="utf-8"
        )

    (GENERATED_DIR / "hero-compact.svg").write_text(
        render_compact_hero(config), encoding="utf-8"
    )
    (GENERATED_DIR / "activity-compact.svg").write_text(
        render_compact_activity(username, stats, langs), encoding="utf-8"
    )

    return {"username": username, "source": source, "stats": stats, "langs": langs}


def main() -> None:
    parser = argparse.ArgumentParser(description="Generate editorial GitHub profile SVGs.")
    parser.add_argument("--offline", action="store_true", help="Use fallback stats from profile.config.json without calling GitHub API.")
    parser.add_argument("--strict", action="store_true", help="Fail instead of falling back if live GitHub API call fails.")
    parser.add_argument("--username", help="Override GitHub username.")
    args = parser.parse_args()

    result = generate_all(
        offline=args.offline,
        allow_fallback=not args.strict,
        username_override=args.username,
    )
    print(
        f"Generated 10 transparent SVGs for @{result['username']} "
        f"(source={result['source']}, contribs_1y={result['stats']['total_contributions_1y']})"
    )


if __name__ == "__main__":
    main()
