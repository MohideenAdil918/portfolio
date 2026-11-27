#!/usr/bin/env python3
"""Compose verification screenshots into compact review grids."""
from PIL import Image
import os

def grid(files, out, cols=2, w=660):
    imgs = []
    for f in files:
        if os.path.exists(f):
            im = Image.open(f)
            r = w / im.width
            imgs.append(im.resize((w, int(im.height * r))))
        else:
            imgs.append(Image.new("RGB", (w, int(w * 0.6)), "#222222"))
    rows = (len(imgs) + cols - 1) // cols
    maxh = max(i.height for i in imgs)
    canvas = Image.new("RGB", (cols * w + (cols - 1) * 8, rows * maxh + (rows - 1) * 8), "#333333")
    for i, im in enumerate(imgs):
        canvas.paste(im, ((i % cols) * (w + 8), (i // cols) * (maxh + 8)))
    canvas.save(out, quality=82)
    print(out, canvas.size)

grid(["/tmp/v-hero.png", "/tmp/v-work.png"], "/tmp/grid-1.png")
grid(["/tmp/v-skills.png", "/tmp/v-marquee.png"], "/tmp/grid-2.png")
grid(["/tmp/v-voices.png", "/tmp/v-contact.png"], "/tmp/grid-3.png")
grid(["/tmp/v-footer.png", "/tmp/v-hero-light.png"], "/tmp/grid-4.png")
grid(["/tmp/v-mob-hero.png", "/tmp/v-mob-work.png", "/tmp/v-mob-footer.png"], "/tmp/grid-5.png", cols=3, w=360)
