# Polanco Exotic Cars — Asset Inventory

Audit date: 7 December 2026
Source material: `polancoexoticcars_posts.zip` (22 photo carousels, 217 images, 11 Instagram videos) and one WhatsApp screen recording.

Originals are untouched. Every file the website uses is an optimised copy in `public/`.

## How identities were confirmed

Each vehicle was identified from the photographs themselves: rear badges, brand script, grille and wheel design. Where a badge was readable, the identity is marked **Confirmed (badge)**. Where the make and model are clear but the exact variant is not, the identity is marked **Needs confirmation** and the site shows only what is certain.

Nothing below comes from outside the supplied files: no specifications, model years, mileage, prices or availability. Colours are described as they appear in the photographs; they are not factory paint names.

## Summary

| | Count |
|---|---|
| Vehicles with full studio photo sets (on the runway) | 22 |
| Vehicles with video only (runway entry made from a video still) | 1 — Porsche 911 GT3 RS |
| Vehicles with video only (shown in "The Reel" section) | 8 |
| Videos with a usable engine recording | **1** — Porsche 911 GT3 RS |
| Videos whose soundtrack is a music bed | 10 |
| Near-duplicate images removed | 1 |
| Videos excluded | 1 lifestyle video (identifiable members of the public) and 1 WhatsApp video (a design reference, not vehicle footage) |

## Engine recordings

Every Instagram video was checked by spectrogram analysis and against its footage.

| Video | Vehicle | Soundtrack | Engine audio usable? |
|---|---|---|---|
| `…2026-08-25…DcdNCnvsa-p.mp4` | Porsche 911 GT3 RS | Natural sound, no music. Idle from about 0:53, two throttle blips at about 1:05–1:09, timed with shots of the running car (headlights on, driver at the wheel, rear view). | **Yes.** Extracted 0:60.3–0:70.3 → `public/audio/vehicles/porsche-911-gt3-rs.mp3` (192 kbps MP3, loudness-normalised, short fades only) |
| `…2026-12-01…DgakIg_RLY8.mp4` | Lamborghini Huracán | Music with a regular beat throughout | No |
| `…2025-07-26…DMlYlPHtvcM.mp4` | Lamborghini Revuelto | Music with vocals | No |
| `…2024-03-19…C4sXOf5t0lu.mp4` | Ferrari SF90 Stradale | Music | No |
| `…2024-12-23…DD6z-5Gt5ng.mp4` | Ferrari Purosangue | Music | No |
| `…2026-08-18…DcLi8muIIz_.mp4` | Ferrari F8 Spider | Music | No |
| `…2026-08-26…DcgGTIBIRzT.mp4` | Mercedes-AMG G 63, white | Music | No |
| `…2026-08-28…DcmD8TtoPQg.mp4` | Cadillac Escalade 600 | Music | No |
| `…2026-09-15…DdTcRApoH1q.mp4` | Mercedes-Benz GLC 300 Coupé | Music | No |
| `…2026-10-26…De9oE2QIJHQ.mp4` | Mercedes-AMG SL 63 | Music | No |
| `…2026-09-06…Dc8e5fzoRmV.mp4` | Showroom lifestyle video | Music | No |
| `WhatsApp Video 2026-12-02 at 09.11.06.mp4` | Not a vehicle (screen recording of a fashion runway website, used as the design reference) | No audio track | No |

> **Please listen before the presentation.** The GT3 RS recording was identified from its spectrogram (steady idle harmonics, then two broadband rev blips) and from the synced footage. That evidence is strong, but nobody has listened to it by ear yet. Before showing management, play it once to confirm it is the car and not other showroom noise.

**Missing audio:** 22 of the 23 runway vehicles have no authentic engine recording in the supplied material. Their REV ENGINE button shows a disabled "Recording to come" state. Polanco could close this gap by filming a 10-second cold start and a few throttle blips per car with the phone held near the exhaust, without music. The README explains how to add those files.

## Runway vehicles (studio photo sets)

Every carousel follows the same 10-shot sequence, so the gallery labels below use that order unless noted: 01 front three-quarter · 02 steering wheel · 03 front seats · 04 rear seats · 05 dashboard · 06 rear console · 07 dashboard from the door · 08 wheel · 09 side profile · 10 rear.

All studio photos are 1080 × 1080 (a few are 1080 × 1083) and in excellent condition: even lighting, white wall, marble floor. The runway uses a background-removed cut-out of shot 01. Galleries use all shots.

| # | Site ID | Vehicle | Identity | Colour as photographed (exterior / interior) | Source post | Images | Notes |
|---|---|---|---|---|---|---|---|
| 1 | `huracan-green` | Lamborghini Huracán | Needs confirmation (variant) | Green / green and black | `2026-10-05 DeGorTTiCpk` | 9 | Fixed rear wing and carbon rear diffuser. The variant (e.g. LP 580-2, EVO RWD) is not confirmed from the photos. Shot order differs: 04 cockpit, 05 centre console, 06 dashboard, 07 wheel, 08 side profile, 09 rear. Also in video `DgakIg_RLY8` (music soundtrack; "HURACAN" visible on the console). |
| 2 | `rr-cullinan` | Rolls-Royce Cullinan | Needs confirmation (variant) | Black / orange and black | `2026-09-01 DcvvhdNCOUY` | 10 | Orange calipers, star headliner visible. Black Badge status not confirmed. |
| 3 | `g63-matte-black` | Mercedes-AMG G 63 | Confirmed (badge) | Matte black / red | `2026-10-03 DeCSd8eiFin` | 10 | Red calipers, carbon steering wheel. |
| 4 | `gt3rs` | Porsche 911 GT3 RS | Confirmed ("GT3 RS" door script, RS key fob) | Grey / not shown in stills | Video `2026-08-25 DcdNCnvsa-p` | 1 video still | No studio photos. Runway image is a cut-out of a front-on video frame (0:44.6), about 590 px wide, so it is softer than the others. Manthey-lettered rear wing and red wheels visible. **Only vehicle with an authentic engine recording.** |
| 5 | `lexus-lx700h` | Lexus LX 700h | Confirmed (badge) | Black / saddle tan | `2026-08-19 DcN-IrCCI7B` | 10 | Shot order: 06 dashboard, 07 wheel, 08 side profile, 09 open tailgate, 10 rear. |
| 6 | `cla45-yellow` | Mercedes-AMG CLA 45 | Confirmed (badge "CLA 45") | Yellow / black with red stitching | `2026-10-12 DeZBwZgCLy6` | 10 | Whether it is an "S" model is not confirmed. 10 is a close-up of the rear badge. |
| 7 | `g-class-brabus-white` | Mercedes-AMG G-Class with Brabus styling | Needs confirmation | White / red and black | `2026-09-28 Dd1j1CeiFbB` | 10 (11 supplied) | Brabus badging on the spare-wheel cover, tailgate and grab handle. Whether this is a full Brabus conversion is not confirmed. **Duplicate removed:** shot 08 repeats shot 06. |
| 8 | `gle63s-coupe-black` | Mercedes-AMG GLE 63 S Coupé | Confirmed (badge) | Black / black | `2026-09-04 Dc3QW3PCBAd` | 10 | Red calipers. |
| 9 | `e53-coupe-white` | Mercedes-AMG E 53 Coupé | Confirmed (badge) | White / black | `2026-09-03 Dc0gAPviFAp` | 10 | Shot 08 is only 536 × 537 px (gallery use only). |
| 10 | `avatr-12` | AVATR 12 | Confirmed ("AVATR" script and "12" on the tailgate) | Black / red | `2026-12-02 DgcNcDFCFGn` | 10 | Electric. 10 is a close-up of the AVATR script. |
| 11 | `g63-black-red` | Mercedes-AMG G 63 | Confirmed (badge) | Black / red and black | `2026-10-06 DeJWKUPiE22` | 10 | |
| 12 | `audi-sq5` | Audi SQ5 | Confirmed (badge) | Grey / red | `2026-09-10 DdGpc6gCDhc` | 10 | |
| 13 | `gle53-coupe-white` | Mercedes-AMG GLE 53 Coupé | Confirmed (badge) | White / red and black | `2026-09-08 DdBdfWqCDfe` | 10 | |
| 14 | `lc300-vxr` | Toyota Land Cruiser VX.R | Confirmed (badge) | Black / burgundy and black | `2026-11-06 DfZSeEXCNwt` | 10 | Rear-seat screens visible. |
| 15 | `cla45-grey` | Mercedes-AMG CLA 45 | Confirmed (badge "CLA 45") | Matte grey / black with red accents | `2026-09-07 Dc-2ocHCB0j` | 9 | No side-profile shot; 09 is a rear detail. |
| 16 | `gle53-coupe-black-red` | Mercedes-AMG GLE 53 Coupé | Confirmed (badge) | Black / red and black | `2026-09-02 Dcx3AH6CBXq` | 10 | Shot 08 is 611 × 612 px (gallery use only). |
| 17 | `g63-black` | Mercedes-AMG G 63 | Confirmed (badge) | Black / black | `2026-08-18 DcLYXekiLk1` | 10 | "V8 Biturbo" fender badge. |
| 18 | `cla45-white` | Mercedes-AMG CLA 45 | Confirmed (badge "CLA 45") | White / red and black | `2026-09-11 DdJIJgpiH-O` | 10 | Rear spoiler. |
| 19 | `gle63s-coupe-black-ii` | Mercedes-AMG GLE 63 S Coupé | Confirmed (badge) | Black / black with red trim | `2026-09-09 DdDwqGJlWuG` | 10 | A different car from #8 (different wheels and trim). |
| 20 | `gle350` | Mercedes-Benz GLE 350 4MATIC | Confirmed (badge) | Black / black | `2026-08-31 Dcs4AR3CIA5` | 10 | |
| 21 | `lc300-vxr-twin-turbo` | Toyota Land Cruiser VX.R | Confirmed (badges "VX.R", "Twin Turbo") | Black / burgundy | `2026-11-09 Dfg8NsuiIWp` | 9 | Seats still in plastic. Shot order: 05 dashboard, 06 rear screens, 07 wheel, 08 side, 09 rear. |
| 22 | `g63-black-ii` | Mercedes-AMG G 63 | Confirmed (badge) | Black / black | `2026-11-13 DfrXHIViD8h` | 10 | A different car from #17 (different tyres and post date). Shot order: 08 side profile, 09 wheel, 10 rear. |
| 23 | `gle53-coupe-black` | Mercedes-AMG GLE 53 Coupé | Confirmed (badge) | Black / black with red stitching | `2026-08-24 DcaseWHCOTH` | 10 | Red calipers. |

## Video-only vehicles ("The Reel")

These cars appear only in vertical phone videos (720 × 1280). The cars are small in frame and shot at changing angles, so there was no clean still for a consistent runway cut-out. They are presented as muted films with WhatsApp enquiry instead. Each web copy is trimmed to a section without identifiable people and has the soundtrack removed.

| Site ID | Vehicle | Identity | Colour as filmed | Source | Segment used |
|---|---|---|---|---|---|
| `ferrari-sf90` | Ferrari SF90 Stradale | Needs confirmation (front and side vents match; no badge read) | Red with silver livery stripe | `2024-03-19 C4sXOf5t0lu` | 0:01.5–0:15.5 |
| `ferrari-purosangue` | Ferrari Purosangue | Confirmed (distinctive body and "FERRARI" script) | Black / pink-red | `2024-12-23 DD6z-5Gt5ng` | 0:00–0:13 |
| `lamborghini-revuelto` | Lamborghini Revuelto | Confirmed ("Revuelto" sill script) | Yellow | `2025-07-26 DMlYlPHtvcM` | 0:00–0:30 |
| `ferrari-f8-spider` | Ferrari F8 Spider | Needs confirmation | Red / red | `2026-08-18 DcLi8muIIz_` | 0:17.5–0:26 (a person appears earlier) |
| `g63-white` | Mercedes-AMG G 63 | Confirmed (AMG grille, G 63 cabin) | White / red | `2026-08-26 DcgGTIBIRzT` | 0:23–0:34 (a person appears earlier) |
| `cadillac-escalade` | Cadillac Escalade 600 | Confirmed (badge) | Black / tan | `2026-08-28 DcmD8TtoPQg` | 0:40–0:53 (people appear earlier) |
| `glc-coupe` | Mercedes-Benz GLC 300 Coupé | Confirmed (badge) | White / black | `2026-09-15 DdTcRApoH1q` | 0:05.5–0:31.5 |
| `sl63` | Mercedes-AMG SL 63 | Confirmed (badge) | Black / red | `2026-10-26 De9oE2QIJHQ` | 0:38–0:56 |

The Huracán (`DgakIg_RLY8`, 0:00–0:30) and GT3 RS (`DcdNCnvsa-p`, 0:40–1:10.4) videos are also used, in their vehicles' detail panels and in the Reel.

## Excluded

- `…2026-09-06…Dc8e5fzoRmV.mp4`: showroom lifestyle video featuring identifiable people. Not used, to avoid publishing their likeness without consent.
- WhatsApp video: the design reference for the runway layout (an editorial fashion-runway site). It is used for inspiration only. Nothing from it is reproduced.
- Brabus G-Class shot 08: duplicate of shot 06.

## Missing information

- **Specifications, model years, mileage, prices, availability:** none are in the supplied files, so none are shown. The data model has fields ready for when management supplies them (`src/data/vehicles.ts`).
- **Exact variants** for the Huracán, Cullinan, Brabus G-Class, SF90 and F8 Spider.
- **Engine recordings** for 22 runway vehicles and all Reel vehicles.
- **Showroom address and opening hours:** not supplied, so none are shown.
- **Official WhatsApp number:** the demo uses +234 810 651 5846, the publicly listed sales contact given in the brief. Change it in `src/lib/config.ts`.

## Rights and permissions (flag before public use)

1. **Photography and video** were taken from Polanco's Instagram. Confirm Polanco owns them, or has the photographer's licence, before the site is used commercially.
2. **Instagram music** is licensed for use on Instagram only. Every web video copy has its audio removed. Do not restore the original soundtracks.
3. **People in videos:** staff appear in the GT3 RS footage (hands and partly the face, 0:40–1:10). Get their consent, or trim further, before public launch.
4. **Vehicle owners:** some cars may belong to customers or may already be sold. Confirm the cars may be shown publicly.
5. **Manufacturer badges and trademarks** appear in the photography as they are on the cars. The site does not use manufacturer logos as standalone graphics.
6. **The Polanco logo** on the showroom wall appears in the gallery photos. The site's wordmark is a text treatment, not a copy of the logo. Swap in the official logo files if management supplies them.
