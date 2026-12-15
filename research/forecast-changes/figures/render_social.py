#!/usr/bin/env python3
"""Render zero-changes-social.html to ../assets/zero-changes-1200x675.png.
Needs the site served at http://localhost:8765 and Playwright (uv run --with playwright)."""
import asyncio
import shutil
from pathlib import Path
from playwright.async_api import async_playwright

OUT = Path(__file__).resolve().parent.parent / "assets" / "zero-changes-1200x675.png"


async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=shutil.which("google-chrome"))
        pg = await b.new_page(viewport={"width": 1200, "height": 675}, device_scale_factor=1)
        await pg.goto("http://localhost:8765/research/forecast-changes/figures/zero-changes-social.html", wait_until="networkidle")
        await pg.evaluate("document.fonts.ready")
        await pg.locator(".card").screenshot(path=str(OUT))
        await b.close()
    print(f"wrote {OUT}")


asyncio.run(main())
