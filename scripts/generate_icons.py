from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter
import math
import random

ROOT = Path(__file__).resolve().parents[1] / "src-tauri" / "icons"
ROOT.mkdir(parents=True, exist_ok=True)
S = 512

# Deep cosmic-purple background with a subtle radial glow.
base = Image.new("RGB", (S, S))
pix = base.load()
for y in range(S):
    for x in range(S):
        dx, dy = x - 256, y - 250
        d = math.sqrt(dx * dx + dy * dy) / 360
        glow = max(0.0, 1.0 - d)
        pix[x, y] = (
            int(8 + 23 * glow),
            int(5 + 8 * glow),
            int(24 + 55 * glow),
        )
img = base.convert("RGBA")

# Soft violet aura behind the mark.
aura = Image.new("RGBA", (S, S), (0, 0, 0, 0))
ad = ImageDraw.Draw(aura)
ad.ellipse((95, 80, 420, 410), fill=(132, 65, 255, 62))
aura = aura.filter(ImageFilter.GaussianBlur(65))
img = Image.alpha_composite(img, aura)

# Sparse stars; fixed seed keeps generated release assets reproducible.
random.seed(42)
stars = Image.new("RGBA", (S, S), (0, 0, 0, 0))
sd = ImageDraw.Draw(stars)
for _ in range(72):
    x, y = random.randint(24, 488), random.randint(24, 488)
    r = random.choice((1, 1, 2))
    sd.ellipse((x-r, y-r, x+r, y+r), fill=(205, 190, 255, random.randint(55, 150)))
img = Image.alpha_composite(img, stars)

# Geometric A built from a thick, angular path.
mark = Image.new("RGBA", (S, S), (0, 0, 0, 0))
md = ImageDraw.Draw(mark)
outer = [(154, 365), (245, 145), (276, 145), (374, 365),
         (326, 365), (260, 207), (202, 365)]
md.polygon(outer, fill=(190, 145, 255, 255))
md.polygon([(224, 300), (296, 300), (313, 337), (208, 337)], fill=(20, 13, 42, 255))
# Bright center cutout and top highlight.
md.line([(166, 359), (256, 153), (365, 359)], fill=(235, 218, 255, 255), width=8, joint="curve")
md.line([(216, 318), (303, 318)], fill=(166, 112, 255, 255), width=9)

# Orbital swoosh crossing the A.
orbit = Image.new("RGBA", (S, S), (0, 0, 0, 0))
od = ImageDraw.Draw(orbit)
od.arc((78, 172, 435, 385), start=195, end=345, fill=(126, 205, 255, 245), width=12)
od.arc((82, 166, 430, 386), start=195, end=343, fill=(198, 160, 255, 230), width=4)
od.ellipse((365, 274, 390, 299), fill=(218, 235, 255, 255))
orbit = orbit.filter(ImageFilter.GaussianBlur(0.6))
img = Image.alpha_composite(img, mark)
img = Image.alpha_composite(img, orbit)

# A restrained outer border gives the icon a clean app-store silhouette.
final = Image.new("RGBA", (S, S), (0, 0, 0, 0))
fd = ImageDraw.Draw(final)
fd.rounded_rectangle((5, 5, 507, 507), radius=104, fill=(8, 5, 22, 255))
img = Image.alpha_composite(final, img)
img = img.resize((S, S), Image.Resampling.LANCZOS)
img.save(ROOT / "icon.png", optimize=True)
img.save(ROOT / "icon.ico", format="ICO", sizes=[(32, 32), (48, 48), (64, 64), (128, 128), (256, 256)])
print(f"Generated {ROOT / 'icon.png'} and {ROOT / 'icon.ico'}")
