# Polanco Exotic Cars — The Runway

A concept digital showroom for Polanco Exotic Cars, Lagos. The cars are presented like a fashion runway: a featured car takes centre stage while the rest of the collection queues behind it. Every car can be opened in full, heard where a genuine recording exists, and enquired about on WhatsApp with a prefilled message.

Built with Next.js 16 (App Router), React 19, TypeScript (strict), Tailwind CSS 4, GSAP with ScrollTrigger and `@gsap/react`, and Lucide icons. There is no backend, database or authentication.

All photographs and films are Polanco's own, from their Instagram. See `references/ASSET_INVENTORY.md` for the audit: what each file is, how each car was identified, which recordings are genuine, and what needs permission before public use.

---

## Run it locally

Requires Node.js 20.9 or later.

```bash
npm install
npm run dev        # http://localhost:3000
```

Production build:

```bash
npm run build
npm run start
```

## What's on the page

| Section | File |
|---|---|
| Runway: desktop procession and mobile swipe strip | `src/components/runway/` |
| Vehicle details panel | `src/components/vehicle/VehicleDetails.tsx` |
| Lookbook | `src/components/vehicle/VehicleLookbook.tsx` |
| The Reel (pinned horizontal films) | `src/components/sections/CinematicReel.tsx` |
| About, experience, contact | `src/components/sections/` |
| Engine sound | `src/lib/audio.ts`, `src/hooks/useEngineAudio.ts`, `src/components/audio/` |

Desktop controls: the arrow keys, the on-screen arrows, horizontal trackpad swipes, clicking a car in the queue, or the **Index** list. On phones and narrow tablets the runway becomes a native swipe strip with scroll snapping. Visitors who prefer reduced motion get short fades, and the films don't play automatically.

---

## Update vehicle information

All vehicle data is in **`src/data/vehicles.ts`**. Each entry has:

- `manufacturer`, `model`, `displayName`, `edition` (the short colour line that tells similar cars apart)
- `category`: `suv`, `coupe-suv`, `saloon-coupe` or `supercar`. A category with no cars is hidden automatically.
- `colour`, `description`, `observed` (details visible in the photographs)
- `specs`: **empty on purpose.** Add verified figures only, e.g. `specs: [{ label: "Model year", value: "2025" }]`. They appear in the details panel.
- `availability`: `null` until confirmed.

The runway order is the order of the array.

## Add new vehicle images

1. Create `public/images/vehicles/<vehicle-id>/`.
2. Add the gallery as WebP files named `01.webp`, `02.webp`, … (1080 px square works well). Keep the originals somewhere else; the site only needs the web copies.
3. Add a **runway cut-out** as `runway.webp`: a transparent-background WebP of the car at about 1000 px wide, front facing right, three-quarter view. Any background-removal tool works. Trim the transparent edges.
4. Add the image sizes to `src/data/assetDimensions.ts` (width and height for `runway` and for each gallery shot).
5. Add a `define({...})` entry in `src/data/vehicles.ts` with the same `id`. If your shot order differs from the standard sequence (01 front three-quarter … 10 rear), use `shotOverrides` so the alt text stays accurate.

## Add new vehicle videos

1. Encode a web copy **without its soundtrack**. Instagram music is licensed for Instagram only.
   ```bash
   ffmpeg -i original.mp4 -an -c:v libx264 -preset veryfast -crf 27 -pix_fmt yuv420p \
     -movflags +faststart -vf "scale=720:-2" public/videos/vehicles/<id>.mp4
   ```
2. Save a poster frame as `public/images/films/<id>-poster.webp`.
3. To show it in the details panel, add `video: { src, poster, label }` to the vehicle in `vehicles.ts`.
4. To show it in the Reel, add an entry to `src/data/films.ts`. Set `vehicleId` if the car is also on the runway.

Videos load only when scrolled near, and play muted.

## Add engine sound recordings

Only authentic recordings of that exact car. Never a generic sound effect.

1. Record about 10 seconds: a cold start or idle, then two or three throttle blips, with no music and the phone near the exhaust.
2. Export as MP3 (192 kbps) to `public/audio/vehicles/<name>.mp3`. To cut it from a video:
   ```bash
   ffmpeg -ss 60.3 -t 10 -i video.mp4 -vn -af "afade=t=in:st=0:d=0.25,afade=t=out:st=9.4:d=0.6,loudnorm=I=-16:TP=-1.5" \
     -c:a libmp3lame -b:a 192k public/audio/vehicles/<name>.mp3
   ```
3. Map it in **`src/data/audio.ts`**:
   ```ts
   "g63-matte-black": {
     src: "/audio/vehicles/mercedes-amg-g63-matte-black.mp3",
     source: "Recorded in the showroom, 12 Dec 2026",
     duration: 10,
   },
   ```
   The key must match the vehicle `id`. The REV ENGINE button switches from "Recording to come" to active automatically.

How playback works: one shared audio element (`src/lib/audio.ts`) means only one recording can play at a time. It loads on the first click, never autoplays, and stops when the selected car changes. Visitors can replay, stop and mute.

## Change the WhatsApp number

Edit **`src/lib/config.ts`**:

```ts
whatsappNumber: "2348106515846",   // international format, digits only
phoneDisplay: "+234 810 651 5846",
```

The prefilled messages are in `src/lib/whatsapp.ts`.

---

## Deploy to Vercel

1. Push this folder to a GitHub repository. The `references/` originals are git-ignored; keep them out of the repository.
2. In Vercel, choose **Add New → Project**, import the repository, and keep the defaults (Framework preset Next.js, build command `next build`).
3. Deploy. Nothing needs configuring: no environment variables, no database.

Or from the terminal:

```bash
npm i -g vercel
vercel          # preview
vercel --prod   # production
```

The site is marked `noindex` while it's a concept demo. Remove the `robots` line in `src/app/layout.tsx` when it goes public.

## Before public launch

- Confirm usage rights for the photography and video, and consent from staff who appear in the GT3 RS film.
- Confirm the variants flagged in the asset inventory (Huracán, Cullinan, Brabus G-Class, SF90, F8 Spider).
- Replace the concept copy in `BrandIntroduction.tsx` with approved text, and swap the text wordmark for the official logo if supplied.
- Listen to `public/audio/vehicles/porsche-911-gt3-rs.mp3` by ear to confirm it's the car.
