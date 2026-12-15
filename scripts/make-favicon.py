"""Builds the favicons in public/: "I." monogram. Run: python3 scripts/make-favicon.py"""
from PIL import Image, ImageDraw

S = 512  # draw large, then downscale for crisp edges
BG, FG, ACCENT = (11, 17, 32), (248, 250, 252), (34, 197, 94)

def icon(pad=0):
    img = Image.new('RGBA', (S, S), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    d.rounded_rectangle((pad, pad, S - pad, S - pad), radius=int(S * 0.22), fill=BG)
    d.rounded_rectangle((150, 120, 238, 392), radius=18, fill=FG)   # the "I"
    d.ellipse((282, 304, 370, 392), fill=ACCENT)                    # the "."
    return img

base = icon()
base.save('public/favicon.ico', sizes=[(16, 16), (32, 32), (48, 48)])
base.resize((180, 180), Image.LANCZOS).save('public/apple-touch-icon.png', optimize=True)
base.resize((192, 192), Image.LANCZOS).save('public/icon-192.png', optimize=True)

svg = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {S} {S}">
  <rect width="{S}" height="{S}" rx="{int(S * 0.22)}" fill="#0b1120"/>
  <rect x="150" y="120" width="88" height="272" rx="18" fill="#fff"/>
  <circle cx="326" cy="348" r="44" fill="#22c55e"/>
</svg>
'''
open('public/favicon.svg', 'w').write(svg)
print('wrote public/favicon.ico, favicon.svg, apple-touch-icon.png, icon-192.png')
