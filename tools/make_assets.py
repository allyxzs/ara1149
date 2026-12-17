#!/usr/bin/env python3
"""Generate assets/logo.svg, assets/print.png and assets/demo.gif (PIL).

Reflects the real teal-and-gold smile-calendar UI. Deterministic.
"""
import math
import os

from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
ASSETS = os.path.join(ROOT, "assets")
BG = (6, 35, 31)
CARD = (13, 51, 45)
TEAL = (45, 212, 191)
GOLD = (245, 196, 81)
TEXT = (236, 253, 245)
MUTED = (167, 216, 205)


def font(size, bold=False):
    names = ["DejaVuSans-Bold.ttf" if bold else "DejaVuSans.ttf"]
    for base in ("/usr/share/fonts/truetype/dejavu/", "/usr/share/fonts/truetype/liberation/"):
        for name in names:
            path = os.path.join(base, name)
            if os.path.exists(path):
                return ImageFont.truetype(path, size)
    return ImageFont.load_default()


def logo_svg():
    teeth = []
    for i in range(14):
        d = abs(i - 6.5) / 6.5
        x = 28 + i * 15.5
        y = 52 + d * d * 42
        rot = (i - 6.5) * 4
        teeth.append(
            f'<rect x="{x:.1f}" y="{y:.1f}" width="13" height="26" rx="5" '
            f'fill="#ffffff" transform="rotate({rot:.1f} {x + 6.5:.1f} {y + 13:.1f})"/>')
    return (
        '<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="0 0 256 256">\n'
        '<rect width="256" height="256" rx="56" fill="#06231f"/>\n'
        '<circle cx="128" cy="118" r="96" fill="none" stroke="#2dd4bf" stroke-width="5" opacity="0.55"/>\n'
        + "\n".join(teeth)
        + '\n<path d="M52 150 Q128 216 204 150" fill="none" stroke="#f5c451" stroke-width="9" stroke-linecap="round"/>\n'
        '<text x="128" y="240" text-anchor="middle" font-family="sans-serif" font-size="21" '
        'font-weight="700" fill="#ecfdf5">ARA 1149</text>\n</svg>\n')


def draw_scene(highlight_day=28, score=39):
    img = Image.new("RGB", (1280, 800), BG)
    d = ImageDraw.Draw(img, "RGBA")
    for cx, cy, r, color in ((1150, -60, 340, (15, 118, 110, 70)), (60, 760, 300, (245, 196, 81, 36))):
        d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=color)
    d.rounded_rectangle([48, 40, 250, 76], 18, outline=TEAL, width=2)
    d.text((149, 58), "ARA 1149 · 11XX", font=font(17, True), fill=TEAL, anchor="mm")
    d.text((48, 92), "Oral Health Plan", font=font(52, True), fill=TEXT)
    d.text((50, 158), "A gradual smile calendar — small weekly steps.", font=font(23), fill=MUTED)
    # left card: smile + score + calendar
    d.rounded_rectangle([48, 210, 640, 752], 28, fill=CARD, outline=(255, 255, 255, 40))
    for i in range(14):
        dd = abs(i - 6.5) / 6.5
        x = 150 + i * 29
        y = 238 + dd * dd * 40
        d.rounded_rectangle([x, y, x + 23, y + 36], 8, fill=(255, 255, 255))
    d.text((344, 330), str(score), font=font(84, True), fill=TEAL, anchor="mm")
    d.text((344, 384), "habit score · starting out", font=font(20), fill=MUTED, anchor="mm")
    for day in range(28):
        col, row = day % 7, day // 7
        x, y = 82 + col * 78, 424 + row * 78
        fill = (45, 212, 191, 60) if day < highlight_day else (255, 255, 255, 14)
        d.rounded_rectangle([x, y, x + 64, y + 64], 14, fill=fill, outline=(255, 255, 255, 36))
        d.text((x + 32, y + 20), str(day + 1), font=font(19, True), fill=TEXT, anchor="mm")
        d.ellipse([x + 16, y + 40, x + 28, y + 52], fill=TEAL)
        if day % 7 < 2 + row:
            d.ellipse([x + 36, y + 40, x + 48, y + 52], fill=GOLD)
    # right: week cards
    weeks = [("WEEK 1 · FOUNDATION", "1× brush/day · 2× floss/week", "Book a dental check-up"),
             ("WEEK 4 · BUILD", "1.5× brush/day · 4× floss/week", "Swap one sugary drink"),
             ("WEEK 8 · MAINTAIN", "2× brush/day · 7× floss/week", "Celebrate the streak")]
    for i, (head, targets, task) in enumerate(weeks):
        y = 210 + i * 182
        d.rounded_rectangle([680, y, 1232, y + 162], 28, fill=CARD, outline=(255, 255, 255, 40))
        d.text((716, y + 26), head, font=font(19, True), fill=GOLD)
        d.text((716, y + 66), targets, font=font(27, True), fill=TEXT)
        d.text((716, y + 112), task, font=font(22), fill=MUTED)
    return img


def main():
    os.makedirs(ASSETS, exist_ok=True)
    with open(os.path.join(ASSETS, "logo.svg"), "w", encoding="utf-8") as fh:
        fh.write(logo_svg())
    draw_scene().save(os.path.join(ASSETS, "print.png"))
    frames = [draw_scene(highlight_day=round(28 * (i + 1) / 14),
                         score=round(18 + 21 * (i + 1) / 14)).resize((960, 600))
              for i in range(14)]
    frames[0].save(os.path.join(ASSETS, "demo.gif"), save_all=True,
                   append_images=frames[1:], duration=150, loop=0)
    print("assets written: logo.svg print.png demo.gif")


if __name__ == "__main__":
    main()
