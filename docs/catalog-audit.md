# Catalog audit

The script checks files on disk. It does not open a browser and does not claim a card has visible pixels.
`.gitignore` keeps paid-kit artwork out of git (`Artwork from a paid kit; not ours to redistribute.` and `Images used only by Pro designs.`). Those filenames are not referenced by the current design HTML, so they were not un-ignored and they were not used as a reason to unpublish.
`checked by` is `automated` when the result is a file exists / size / missing-path check. It is `manual` when a person still has to look at the card.
Detail routes are the page paths. This script does not send HTTP requests.

| slug | category | tier | preview | asset check | checked by | detail route | hide |
| --- | --- | --- | --- | --- | --- | --- | --- |
| button | Actions | free | live html | no raster assets; pixels not checked | manual | /components/button | no |
| rim-button | Actions | free | live html | no raster assets; pixels not checked | manual | /components/rim-button | no |
| notch-toolbar | Actions | free | live html | 1 raster file(s) on disk; pixels not checked | manual | /components/notch-toolbar | no |
| toggle | Controls | free | live html | no raster assets; pixels not checked | manual | /components/toggle | no |
| text-field | Forms | free | live html | no raster assets; pixels not checked | manual | /components/text-field | no |
| sign-in-card | Forms | free | live html | no raster assets; pixels not checked | manual | /components/sign-in-card | no |
| segmented-control | Controls | free | live html | no raster assets; pixels not checked | manual | /components/segmented-control | no |
| badge | Status | free | live html | no raster assets; pixels not checked | manual | /components/badge | no |
| status-dot | Status | free | live html | no raster assets; pixels not checked | manual | /components/status-dot | no |
| progress-bar | Status | free | live html | no raster assets; pixels not checked | manual | /components/progress-bar | no |
| notice | Status | free | live html | no raster assets; pixels not checked | manual | /components/notice | no |
| spinner | Status | free | live html | no raster assets; pixels not checked | manual | /components/spinner | no |
| dot-matrix | Status | free | live html | no raster assets; pixels not checked | manual | /components/dot-matrix | no |
| boat-loader | Status | free | live html | no raster assets; pixels not checked | manual | /components/boat-loader | no |
| boat-loaders | Status | free | live html | no raster assets; pixels not checked | manual | /components/boat-loaders | no |
| skeleton | Status | free | live html | no raster assets; pixels not checked | manual | /components/skeleton | no |
| logo-sheet | Blocks | free | live html | no raster assets; pixels not checked | manual | /components/logo-sheet | no |
| card-ring | Blocks | free | live html | 1 raster file(s) on disk; pixels not checked | manual | /components/card-ring | no |
| dock | Controls | free | live html | 5 raster file(s) on disk; pixels not checked | manual | /components/dock | no |
| app-hub | Blocks | free | live html | 1 raster file(s) on disk; pixels not checked | manual | /components/app-hub | no |
| side-nav | Controls | free | live html | no raster assets; pixels not checked | manual | /components/side-nav | no |
| slider | Controls | free | live html | no raster assets; pixels not checked | manual | /components/slider | no |
| checkbox | Forms | free | live html | no raster assets; pixels not checked | manual | /components/checkbox | no |
| key-chip | Actions | free | live html | no raster assets; pixels not checked | manual | /components/key-chip | no |
| dither-wave | Backgrounds | free | live html | no raster assets; pixels not checked | manual | /backgrounds/dither-wave | no |
| hero | Blocks | free | live html | 2 raster file(s) on disk; pixels not checked | manual | /components/hero | no |
| hero-grid | Blocks | free | live html | missing /blocks/grid-hero-avatar.jpg (3993 bytes) | automated | /components/hero-grid | no |
| sign-in | Blocks | free | live html | 1 raster file(s) on disk; pixels not checked | manual | /components/sign-in | no |
| pricing | Blocks | free | live html | no raster assets; pixels not checked | manual | /components/pricing | no |
| feature-grid | Blocks | free | live html | no raster assets; pixels not checked | manual | /components/feature-grid | no |
| footer-glow | Blocks | free | live html | no raster assets; pixels not checked | manual | /components/footer-glow | no |
| email-dither | Emails | free | live html | missing /emails/logo-white.png (3519 bytes) | automated | /components/email-dither | no |
| glowcap | sutrix | see catalog | video | file 1524 KB | automated | /components/glowcap | no |
| tuner | sutrix | see catalog | poster | file 26 KB | automated | /components/tuner | no |
| receipt | sutrix | see catalog | poster | file 126 KB | automated | /components/receipt | no |
| after-dark | sutrix | see catalog | poster | file 27 KB | automated | /components/after-dark | no |
| ember-tide | sutrix | see catalog | video | file 369 KB | automated | /components/ember-tide | no |
| signals | sutrix | see catalog | poster | file 127 KB | automated | /components/signals | no |
| skein | sutrix | see catalog | poster | file 56 KB | automated | /components/skein | no |
| glass-tabs | sutrix | see catalog | video | file 142 KB | automated | /components/glass-tabs | no |
| midwater | sutrix | see catalog | video | file 557 KB | automated | /components/midwater | no |
| filters | sutrix | see catalog | poster | file 38 KB | automated | /components/filters | no |
| trail | sutrix | see catalog | poster | file 163 KB | automated | /components/trail | no |
| tear-ticket | sutrix | see catalog | video | file 612 KB | automated | /components/tear-ticket | no |
| cedro | sutrix | see catalog | video | file 461 KB | automated | /components/cedro | no |
| selvedge | sutrix | see catalog | video | file 392 KB | automated | /components/selvedge | no |
| swish | sutrix | see catalog | video | file 304 KB | automated | /components/swish | no |
| taffy | sutrix | see catalog | video | file 275 KB | automated | /components/taffy | no |
| volta | sutrix | see catalog | video | file 273 KB | automated | /components/volta | no |
| silk | Backgrounds | see catalog | live shader | drawn on a canvas; pixels not checked | manual | /backgrounds/silk | no |
| grain-glow | Backgrounds | see catalog | live shader | drawn on a canvas; pixels not checked | manual | /backgrounds/grain-glow | no |
| embers | Backgrounds | see catalog | live shader | drawn on a canvas; pixels not checked | manual | /backgrounds/embers | no |
| dappled-light | Backgrounds | see catalog | live shader | drawn on a canvas; pixels not checked | manual | /backgrounds/dappled-light | no |
| aurora | Backgrounds | see catalog | live shader | drawn on a canvas; pixels not checked | manual | /backgrounds/aurora | no |
| eclipse | Backgrounds | see catalog | live shader | drawn on a canvas; pixels not checked | manual | /backgrounds/eclipse | no |
| night-sky | Backgrounds | see catalog | live shader | drawn on a canvas; pixels not checked | manual | /backgrounds/night-sky | no |
| dither-field | Backgrounds | see catalog | live shader | drawn on a canvas; pixels not checked | manual | /backgrounds/dither-field | no |
| halftone-drift | Backgrounds | see catalog | live shader | drawn on a canvas; pixels not checked | manual | /backgrounds/halftone-drift | no |
| contours | Backgrounds | see catalog | live shader | drawn on a canvas; pixels not checked | manual | /backgrounds/contours | no |
| wind | Backgrounds | see catalog | live shader | drawn on a canvas; pixels not checked | manual | /backgrounds/wind | no |
| dot-ripple | Backgrounds | see catalog | live shader | drawn on a canvas; pixels not checked | manual | /backgrounds/dot-ripple | no |
| horizon-grid | Backgrounds | see catalog | live shader | drawn on a canvas; pixels not checked | manual | /backgrounds/horizon-grid | no |
| ridgelines | Backgrounds | see catalog | live shader | drawn on a canvas; pixels not checked | manual | /backgrounds/ridgelines | no |
| constellation | Backgrounds | see catalog | live shader | drawn on a canvas; pixels not checked | manual | /backgrounds/constellation | no |
| grid-beams | Backgrounds | see catalog | live shader | drawn on a canvas; pixels not checked | manual | /backgrounds/grid-beams | no |

Items checked: 65.
