#!/usr/bin/env python3
"""Regenerate web/sitemap.xml with the current date as lastmod."""

from datetime import date
from pathlib import Path

URLS = [
    # (loc, changefreq, priority)
    ("https://hardrevival.net/", "monthly", "1.0"),
    ("https://hardrevival.net/datenschutz/", "yearly", "0.3"),
]

BASE = Path(__file__).resolve().parent.parent / "web"

def build_xml(lastmod: str) -> str:
    entries = "".join(
        f"  <url>\n"
        f"    <loc>{loc}</loc>\n"
        f"    <lastmod>{lastmod}</lastmod>\n"
        f"    <changefreq>{changefreq}</changefreq>\n"
        f"    <priority>{priority}</priority>\n"
        f"  </url>\n"
        for loc, changefreq, priority in URLS
    )
    return (
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
        + entries
        + "</urlset>\n"
    )


def main() -> None:
    lastmod = date.today().isoformat()
    path = BASE / "sitemap.xml"
    path.write_text(build_xml(lastmod))
    print(f"Wrote {path} with lastmod={lastmod}")


if __name__ == "__main__":
    main()
