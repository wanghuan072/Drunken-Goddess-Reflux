"""Prepare the approved original share artwork and goblet emblem for the site."""
from pathlib import Path
import sys

from PIL import Image, ImageOps

if len(sys.argv) != 3:
    raise SystemExit("Usage: python scripts/create-brand-assets.py OG_ART.png GOBLET_LOGO.png")

public = Path(__file__).resolve().parents[1] / "public"
with Image.open(sys.argv[1]) as share:
    ImageOps.fit(share.convert("RGB"), (1200, 630)).save(public / "images/og-image.png", optimize=True)

with Image.open(sys.argv[2]) as emblem:
    logo = ImageOps.contain(emblem.convert("RGBA"), (256, 256))
    logo.save(public / "logo.png", optimize=True)
    logo.save(public / "favicon.ico", sizes=[(16, 16), (32, 32), (48, 48)])
    apple = Image.new("RGBA", (180, 180), "#1b101f")
    mark = ImageOps.contain(logo, (152, 152))
    apple.alpha_composite(mark, ((180 - mark.width) // 2, (180 - mark.height) // 2))
    apple.convert("RGB").save(public / "apple-touch-icon.png", optimize=True)
