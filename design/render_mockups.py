#!/usr/bin/env python3
"""Render the HTML mockups in design/mockups into optimised JPGs in public/images.

Usage: python3 design/render_mockups.py [name ...]
Requires Google Chrome (or Chromium) on PATH and Pillow.
"""
import os
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
MOCKUPS = ROOT / "design" / "mockups"
OUT = ROOT / "public" / "images" / "projects"
CHROME = shutil.which("google-chrome") or shutil.which("chromium") or shutil.which("chromium-browser")

DESKTOP = ("1600,1200", 1.25, "jpg", 88)
MOBILE = ("780,1688", 1.5, "jpg", 88)

SHOTS = {
    "business": ("business.html", DESKTOP),
    "landing": ("landing.html", DESKTOP),
    "commerce": ("commerce.html", DESKTOP),
    "corporate": ("corporate.html", DESKTOP),
    "portfolio": ("portfolio.html", DESKTOP),
    "application": ("application.html", DESKTOP),
    "business-mobile": ("business-m.html", MOBILE),
    "landing-mobile": ("landing-m.html", MOBILE),
    "commerce-mobile": ("commerce-m.html", MOBILE),
    "corporate-mobile": ("corporate-m.html", MOBILE),
    "portfolio-mobile": ("portfolio-m.html", MOBILE),
    "application-mobile": ("application-m.html", MOBILE),
}


def render(name: str) -> None:
    html, (size, scale, ext, quality) = SHOTS[name]
    src = MOCKUPS / html
    if not src.exists():
        print(f"skip {name}: {html} not found")
        return
    OUT.mkdir(parents=True, exist_ok=True)
    tmp = Path(tempfile.mkdtemp(prefix="mockup-"))
    png = tmp / f"{name}.png"
    cmd = [
        CHROME,
        "--headless=new",
        "--no-sandbox",
        "--disable-gpu",
        "--hide-scrollbars",
        "--disable-dev-shm-usage",
        f"--force-device-scale-factor={scale}",
        f"--window-size={size}",
        "--virtual-time-budget=5000",
        "--default-background-color=00000000",
        f"--screenshot={png}",
        src.as_uri(),
    ]
    subprocess.run(cmd, check=True, capture_output=True, timeout=120)
    out = OUT / f"{name}.{ext}"
    im = Image.open(png).convert("RGB")
    im.save(out, "JPEG" if ext == "jpg" else ext.upper(), quality=quality, optimize=True, progressive=True)
    print(f"{name}: {im.size[0]}x{im.size[1]} -> {out.relative_to(ROOT)} ({out.stat().st_size // 1024} KB)")


if __name__ == "__main__":
    if not CHROME:
        sys.exit("Chrome/Chromium not found on PATH")
    names = sys.argv[1:] or list(SHOTS.keys())
    for n in names:
        render(n)
