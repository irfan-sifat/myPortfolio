"""Builds public/og-image.jpg (1200x630 social sharing card). Run: python3 scripts/make-og-image.py"""
from PIL import Image, ImageDraw, ImageFilter, ImageFont

W, H = 1200, 630
BG, ACCENT, ACCENT2 = (9, 9, 11), (45, 212, 191), (129, 140, 248)
FONT = '/usr/share/fonts/dejavu/DejaVuSans{}.ttf'

img = Image.new('RGB', (W, H), BG)

# soft glows
glow = Image.new('RGBA', (W, H), (0, 0, 0, 0))
g = ImageDraw.Draw(glow)
g.ellipse((700, 60, 1180, 620), fill=ACCENT + (90,))
g.ellipse((-200, -300, 500, 200), fill=ACCENT2 + (60,))
img.paste(glow.filter(ImageFilter.GaussianBlur(110)), (0, 0), glow.filter(ImageFilter.GaussianBlur(110)))

# faint grid
d = ImageDraw.Draw(img, 'RGBA')
for x in range(0, W, 56): d.line([(x, 0), (x, H)], fill=(255, 255, 255, 10))
for y in range(0, H, 56): d.line([(0, y), (W, y)], fill=(255, 255, 255, 10))

# photo, bottom-right, faded at the bottom
photo = Image.open('src/assets/images/myPhoto.png').convert('RGBA')
ph = 600
photo = photo.resize((int(photo.width * ph / photo.height), ph), Image.LANCZOS)
fade = Image.linear_gradient('L').resize(photo.size).point(lambda v: 255 if v < 200 else int(255 * (255 - v) / 55))
alpha = Image.composite(photo.getchannel('A'), Image.new('L', photo.size, 0), fade)
photo.putalpha(alpha)
img.paste(photo, (W - photo.width - 30, H - ph), photo)

# text
f = lambda style, size: ImageFont.truetype(FONT.format(style), size)
d = ImageDraw.Draw(img, 'RGBA')
d.rounded_rectangle((70, 150, 70 + 380, 196), radius=23, fill=(255, 255, 255, 14), outline=(255, 255, 255, 40))
d.ellipse((90, 167, 102, 179), fill=(52, 211, 153))
d.text((116, 160), 'Tech Lead · Agentic AI', font=f('', 22), fill=(212, 212, 216))
d.text((70, 230), 'Irfan Sifat', font=f('-Bold', 84), fill=(255, 255, 255))
d.text((72, 340), 'I lead teams that ship,', font=f('-Bold', 40), fill=ACCENT)
d.text((72, 392), 'with AI in the loop.', font=f('-Bold', 40), fill=ACCENT2)
d.text((72, 480), 'Agentic AI · Full-Stack · Cloud · Leadership', font=f('', 24), fill=(161, 161, 170))
d.text((72, 540), 'irfansifat.xyz', font=f('-Bold', 24), fill=(255, 255, 255))

img.save('public/og-image.jpg', quality=88, optimize=True, progressive=True)
print('wrote public/og-image.jpg')
