#!/usr/bin/env python3
"""Render the Open Graph card (design/og-card.html) into public/og.jpg (1200x630).

Usage: python3 design/render_og.py
Requires Google Chrome (or Chromium) on PATH and Pillow.
"""
import shutil
import subprocess
import tempfile
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "design" / "og-card.html"
OUT = ROOT / "public" / "og.jpg"
CHROME = shutil.which("google-chrome") or shutil.which("chromium") or shutil.which("chromium-browser")


def main() -> None:
    if not CHROME:
        raise SystemExit("Chrome/Chromium not found on PATH.")
    tmp = Path(tempfile.mkdtemp(prefix="og-"))
    png = tmp / "og.png"
    subprocess.run(
        [
            CHROME,
            "--headless=new",
            "--no-sandbox",
            "--disable-gpu",
            "--hide-scrollbars",
            "--disable-dev-shm-usage",
            "--force-device-scale-factor=1",
            "--window-size=1200,630",
            "--virtual-time-budget=4000",
            f"--screenshot={png}",
            SRC.as_uri(),
        ],
        check=True,
    )
    im = Image.open(png).convert("RGB")
    if im.size != (1200, 630):
        raise SystemExit(f"Unexpected render size {im.size}")
    im.save(OUT, "JPEG", quality=90, optimize=True, progressive=True)
    shutil.rmtree(tmp, ignore_errors=True)
    print(f"wrote {OUT.relative_to(ROOT)} ({OUT.stat().st_size // 1024} KB)")


if __name__ == "__main__":
    main()
