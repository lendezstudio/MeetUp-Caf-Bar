# Asset sources

Every image and video on the site, where it came from, and what was done to it.

**Ownership key:** 🟤 **MeetUp's own**: from MeetUp Café & Bar's official Facebook page or their own menu PDF. ⚪ **Stock**: Pexels, free licence.

Originals are kept in `assets/_originals/` (excluded from the deploy via `.gitignore`).

## 🟤 MeetUp photos — Facebook (facebook.com/MUCafeAndBar)

Processing for all: crop (removing promo text, logos and frame lines), light median denoise, 2× Lanczos upscale + unsharp mask (Real-ESRGAN could not be installed: the disk had only about 160 MB free), partial white balance, shadow lift, a warm highlight / deep-green shadow split-tone, soft vignette, then WebP at 640 / 1200 / 1800 px.

| File (`assets/img/`) | Group | Source photo |
|---|---|---|
| `latte-*.webp` | product | https://www.facebook.com/photo/?fbid=1400394245445261 |
| `breakfast-tapa-*.webp` | product | https://www.facebook.com/photo/?fbid=1424537809697571 |
| `breakfast-omelette-*.webp` | product | https://www.facebook.com/photo/?fbid=1424537879697564 |
| `breakfast-hash-*.webp` | product | https://www.facebook.com/photo/?fbid=1424537849697567 |
| `waffle-*.webp` | product | https://www.facebook.com/photo/?fbid=1424537796364239 |
| `chicken-burger-*.webp` | product | https://www.facebook.com/photo/?fbid=1427306022754083 |
| `seafood-pasta-*.webp` | product | https://www.facebook.com/photo/?fbid=1507951464689538 |
| `stuffed-squid-photo-*.webp` | product | https://www.facebook.com/photo/?fbid=1507917281359623 |
| `calamari-*.webp` | product | https://www.facebook.com/photo/?fbid=1507917268026291 |
| `bread-and-beer-*.webp` | product | https://www.facebook.com/photo/?fbid=1554548123363205 |
| `coffee-and-cake-*.webp` | interior | https://www.facebook.com/photo/?fbid=1400394242111928 |
| `interior-long-table-*.webp` | interior | https://www.facebook.com/photo/?fbid=1400394238778595 |
| `interior-buffet-*.webp` | interior | https://www.facebook.com/photo/?fbid=999081378909885 |
| `interior-buffet-row-*.webp` | interior | https://www.facebook.com/photo/?fbid=999081508909872 |
| `interior-night-*.webp` | interior | https://www.facebook.com/photo/?fbid=1451334957017856 |
| `private-room-*.webp` | interior | https://www.facebook.com/photo/?fbid=1451335437017808 |
| `exterior-sign-*.webp` | exterior | https://www.facebook.com/photo/?fbid=1451335687017783 |
| `bar-counter-*.webp` | interior | https://www.facebook.com/photo/?fbid=571538191593601 |
| `lamp-night-*.webp` | interior | https://www.facebook.com/photo/?fbid=578739454206808 |
| `cocktails-*.webp` | product | https://www.facebook.com/photo/?fbid=571084614972292 |

Hero stills `hero-day-*.webp` / `hero-day-portrait.webp` are composed from `latte` (fbid 1400394245445261) on a generated dark set. `hero-night-*.webp` is composed from `cocktails` (fbid 571084614972292). `og-image.jpg` = hero-day + the logo.

## 🟤 MeetUp's menu PDF (bit.ly/MenuMeetUp → https://drive.google.com/file/d/1WLsGHHvMTnujg3kZYH-AAHvKSWHrJD9V/view)

The transparent product images were extracted directly from the PDF's embedded image layers, with their soft masks. Plated dishes were re-composited from their plate and food layers at the positions the menu uses.

| File | Source in the PDF |
|---|---|
| `assets/img/logo-gold.*`, `crest-gold.*`, `favicon*`, `apple-touch-icon.png` | Page 1 logo layer, recoloured to the rose-gold sampled from MeetUp's Facebook profile logo (#E1BFA4 → #CDA280 → #B3865F) |
| `assets/cut/sisig.webp` | p.2 Pork Belly Sisig |
| `assets/cut/nachos.webp` | p.2 Beef Nachos |
| `assets/cut/onion-rings.webp` | p.2 Onion Rings |
| `assets/cut/flatbread-three-cheese.webp` | p.3 Three Cheese |
| `assets/cut/flatbread-truffle.webp` | p.3 Truffle Mushroom |
| `assets/cut/flatbread-meat-lovers.webp` | p.3 Meat Lovers |
| `assets/cut/mushroom-soup.webp` | p.4 Mushroom Medley |
| `assets/cut/bacon-mushroom-burger.webp` | p.5 Bacon & Mushroom Melt |
| `assets/cut/spicy-chicken-burger.webp` | p.5 Spicy Chicken Fillet |
| `assets/cut/lechon-belly-platter.webp` | p.7 Signature Lechon Belly (sharing) |
| `assets/cut/alfredo.webp` | p.4 Grilled Chicken Alfredo (plate + food layers) |
| `assets/cut/stuffed-squid.webp` | p.6 Stuffed Squid (plate + food) |
| `assets/cut/lechon-rice.webp` | p.6 Signature Lechon Belly rice meal (plate + food) |
| `assets/cut/peri-peri-chicken.webp` | p.6 Peri peri Chicken (plate + rice + chicken) |
| `assets/cut/back-ribs.webp` | p.7 Signature Back Ribs (board + ribs), rotated |
| `assets/cut/kare-kare.webp` | p.7 Kare-kare (bowl + pork knuckle) |
| `assets/cut/ing-lettuce.webp` | Decorative ingredient from MeetUp's menu design. *Likely licensed stock inside their Canva menu: confirm before production use* |
| `assets/cut/ing-tomatoes.webp` | Decorative ingredient from MeetUp's menu design. *Likely licensed stock inside their Canva menu: confirm before production use* |
| `assets/cut/ing-spoons.webp` | Decorative ingredient from MeetUp's menu design. *Likely licensed stock inside their Canva menu: confirm before production use* |
| `assets/cut/ing-herbs.webp` | Decorative ingredient from MeetUp's menu design. *Likely licensed stock inside their Canva menu: confirm before production use* |
| `assets/cut/ing-cheese.webp` | Decorative ingredient from MeetUp's menu design. *Likely licensed stock inside their Canva menu: confirm before production use* |
| `assets/cut/ing-pasta.webp` | Decorative ingredient from MeetUp's menu design. *Likely licensed stock inside their Canva menu: confirm before production use* |
| `assets/cut/ing-spices.webp` | Decorative ingredient from MeetUp's menu design. *Likely licensed stock inside their Canva menu: confirm before production use* |
| `assets/cut/ing-fries.webp` | Decorative ingredient from MeetUp's menu design. *Likely licensed stock inside their Canva menu: confirm before production use* |

## ⚪ Stock video — Pexels (free licence, https://www.pexels.com/license/)

Processing: trimmed to 10 s, audio removed, scaled to 1920 px wide, 30 fps, light warm grade, H.264 `-crf 26 -preset veryfast -movflags +faststart`. Each has a WebP poster.

| File (`assets/video/`) | Used for | Pexels page (creator credited there) |
|---|---|---|
| `pour.mp4` / `pour.webp` | "The Pour" slide | https://www.pexels.com/video/19157857/ |
| `steam.mp4` / `steam.webp` | Café panel, rising steam | https://www.pexels.com/video/9534789/ |
| `beans.mp4` / `beans.webp` | Fusion Kitchen backdrop | https://www.pexels.com/video/32896425/ |
| `afterdark.mp4` / `afterdark.webp` | After Dark section | https://www.pexels.com/video/7593122/ |

> **Creator names still to fill in.** Pexels' Cloudflare check blocked automated reading of the video pages during this build. Open each link above and add the creator name here and in the site footer credits. No faces appear in any clip (checked frame by frame).
