# Prompts for the Nivaas photo tour and video walkthrough

Make the photos with **Nano Banana Pro** (Parts 1 and 2) and the video clips in **Google
Flow** from those photos (Part 3). Save everything with the file names in the last section.
Once they are in this folder, the site gets both versions (photo tour and video walkthrough)
so you can choose one.

The house is fictional. The site showed a small "Illustrative images" note on the tour so
customers would not take it for a home you have fitted; that note was removed on 8 Dec 2026
at Parth's request.

The plan limits and model names here come from Google's own pages, checked on
3 December 2026 (links at the end). Google says limits change often, so check the settings
in Flow's prompt box before you generate.

## Check the first photo for a visible watermark

Google's Nano Banana Pro announcement says images made by **free and Google AI Pro** users
carry a visible watermark (the Gemini sparkle). It says images made by **Google AI Ultra**
subscribers and in **Google AI Studio** have none. It does not say which applies to images
made in Flow.

So look at the corners of your first photo. If the sparkle is there, don't use the photo:
visitors would see it. Make the photos in Google AI Studio instead, or on an Ultra account.

All Google AI images and videos also carry SynthID, an invisible watermark. Visitors don't
see it.

## Order of work

1. **Living room first** (photo 3). It sets the look for the whole house.
2. **Other rooms.** Attach the living room photo as a reference image (Nano Banana Pro
   takes up to 14) and begin each prompt with:
   `Same house as the reference photo: match its materials, colour grading and lighting.`
3. **Lights-off versions.** Attach the lights-on photo and use the edit prompt in Part 2.
   Keep the pair only if the furniture and camera have not moved, because the site swaps one
   for the other.
4. **Videos in Flow.** See Part 3.

## Photo settings

- **Aspect ratio:** 16:9.
- **Resolution:** 2K or higher. In Flow, 2K upscaling is on every plan; 4K needs Ultra.
- **Limits:** in Flow, Nano Banana Pro images don't use credits but have a daily cap: 20 a
  day without a plan, 100 on Plus or Pro, 500 on Ultra. The 13 photos plus a few retries fit
  in a day or two on the free tier.

**Regenerate a photo if:**
- any text, logo, watermark or person appears
- door hardware, the lock, taps or furniture are warped
- one of the devices in its "Must show" line is missing (the tour puts a tappable point on
  each one)

---

## Part 1: Photos with the lights on

### 0. Garden and front of the house: `0-garden-on.jpg`
Must show: facade uplights, security camera on the corner.

```
A contemporary single-storey luxury villa in India at blue hour, photographed from the front garden about 20 metres away. Flat roof with a thin dark fascia, smooth white lime-plaster walls, a tall walnut-wood pivot front door on the left under a small flat canopy, a screen of vertical walnut slats beside the door, large glass windows glowing warm from inside. Small ground uplights wash the white facade with warm light. A compact white security camera is mounted high on the right-hand corner of the house. Large square stone stepping-stones cross a neat green lawn to the front door, with ornamental grasses and round clipped shrubs along the base of the wall. A rectangular swimming pool with glowing turquoise underwater lights in the front right, mature trees on both sides, deep blue sky with a warm orange band low on the horizon. Photorealistic architectural photograph, full-frame camera, 24 mm tilt-shift lens, eye level, straight vertical lines, warm 2700 K lighting, soft realistic shadows, natural colour grading, magazine-quality real-estate photography. No people, no text, no logos, no watermark.
```

### 1. Front door: `1-door-on.jpg`
Must show: smart lock on the door, porch downlight.

```
Close-up of the front entrance of a contemporary villa at blue hour, camera standing on the stone path two metres from the door. A tall, wide walnut-wood pivot door, closed, with a long vertical matte black pull handle and a matte black smart door lock with a fingerprint reader and a small glowing keypad at handle height. A screen of vertical walnut slats to the left of the door, white plaster wall to the right. A recessed round downlight in the flat porch canopy above throws a soft cone of warm light onto the door and the light stone landing. Ornamental grasses on both sides. Photorealistic architectural photograph, full-frame camera, 24 mm tilt-shift lens, eye level, straight vertical lines, warm 2700 K lighting, soft realistic shadows, natural colour grading, magazine-quality real-estate photography. No people, no text, no logos, no watermark.
```

### 2. Entrance foyer: `2-entrance-on.jpg`
Must show: black glass switch panel on the wall, ceiling spotlights.

```
Inside the entrance foyer of a contemporary villa in the evening, looking along a white plaster wall. Large-format pale grey stone floor tiles. A floating walnut console shelf holding a white ceramic vase of dry branches and a small terracotta sphere, with a framed abstract print in muted beige, sage and black above it. On the wall beside the console, at light-switch height, a black glass smart switch panel with four small round backlit touch buttons glowing softly. Recessed spotlights in the white ceiling cast pools of warm light on the floor and wall. A glimpse of the living room through a wide opening at the far end. Photorealistic architectural interior photograph, full-frame camera, 24 mm tilt-shift lens, eye level, straight vertical lines, warm 2700 K lighting, soft realistic shadows, natural colour grading, magazine-quality real-estate photography. No people, no text, no logos, no watermark.
```

### 3. Living room (make this one first): `3-living-on.jpg`
Must show: curtains, ceiling panel light, spotlights above the TV wall, LED strip behind the TV.

```
A spacious contemporary living room in the evening. The far wall is clad from floor to ceiling in vertical walnut slats, with a large wall-mounted TV (screen off, black) whose back edge glows with a soft warm LED strip, a long floating walnut media unit with a thin marble top below it, and three recessed spotlights in the ceiling above the slats. A slim rectangular LED panel light is set into the white ceiling over the seating area. On the left, a floor-to-ceiling window with sheer white curtains hanging from a ceiling track, drawn open to show the garden at dusk. A low beige boucle sectional sofa with sage and terracotta cushions, two round white marble coffee tables on a grey herringbone wool rug, a light oak plank floor, a black arc floor lamp and a tall potted plant in the corner. Photorealistic architectural interior photograph, full-frame camera, 24 mm tilt-shift lens, eye level, straight vertical lines, warm 2700 K lighting, soft realistic shadows, natural colour grading, magazine-quality real-estate photography. No people, no text, no logos, no watermark.
```

### 4. Bedroom: `4-bedroom-on.jpg`
Must show: pendant lights, under-bed LED glow, curtains, ceiling panel light, wall dimmer.

```
A calm contemporary master bedroom in the evening. A low walnut platform bed with crisp white linen bedding, a sage green throw, a terracotta runner and plump linen pillows. Two small globe pendant lights hang low on thin black cords on either side of the bed, above floating walnut nightstands. A warm LED strip glows softly from under the bed frame onto the floor. Behind the bed, a full-height wall of soft beige pleated curtains. A slim rectangular LED panel light set into the white ceiling. Beside the bed on the wall, a small black wall plate with a brass rotary dimmer knob. Warm oak floor, a pale rug, an upholstered bench at the foot of the bed and a potted plant by the window. Photorealistic architectural interior photograph, full-frame camera, 24 mm tilt-shift lens, eye level, straight vertical lines, warm 2700 K lighting, soft realistic shadows, natural colour grading, magazine-quality real-estate photography. No people, no text, no logos, no watermark.
```

### 5. Washroom: `5-washroom-on.jpg`
Must show: round mirror with an LED ring, shower spotlights, water heater with a switch below it.

```
A contemporary washroom in the evening. Walls in white marble with soft grey veining. A floating walnut vanity with a white stone countertop, a round white vessel basin and a matte black wall-mounted tap, with a large round mirror above it framed by a glowing LED ring backlight. To the right, a walk-in shower behind a frameless clear glass screen, with dark grey small square mosaic floor tiles and a black rain shower head, lit by recessed ceiling spotlights. A white cylindrical electric water heater mounted high on the wall, with a small black glass smart switch below it at switch height. A folded linen towel on a black rail. Photorealistic architectural interior photograph, full-frame camera, 24 mm tilt-shift lens, eye level, straight vertical lines, warm 2700 K lighting, soft realistic shadows, natural colour grading, magazine-quality real-estate photography. No people, no text, no logos, no watermark.
```

### 6. Whole home from above: `6-aerial.jpg` (one version only)

```
Drone photograph of a contemporary single-storey flat-roof luxury villa in India at night, seen from high above at a 45-degree angle. Every room glows warmly through large glass windows, ground uplights wash the white facade, a turquoise lit rectangular swimming pool sits in the front garden, large stone stepping-stones cross the lawn to the front door, and mature trees surround the plot. Photorealistic aerial architectural photograph, blue hour, warm 2700 K lighting, natural colour grading, magazine quality. No people, no text, no logos, no watermark.
```

---

## Part 2: The same photos with the lights off

Attach the matching lights-on photo to Nano Banana Pro and save the result as the `-off`
file. These pairs let lights switch in the tour.

### Rooms 1 to 5: `1-door-off.jpg` … `5-washroom-off.jpg`

```
Edit this photo. Keep the camera position, framing, room, furniture, materials and objects exactly the same. Switch off every electric light: ceiling spotlights, ceiling panel lights, LED strips, lamps, pendant lights, the porch downlight and the mirror backlight are all off and dark, with no glow and no light pools. The space is lit only by faint, cool blue evening light from the windows or the sky, so it looks dim. Change nothing else.
```

### Garden: `0-garden-off.jpg`

```
Edit this photo. Keep the camera position, framing, house, garden and pool exactly the same. Switch off only the ground uplights on the white facade and the porch downlight, so the facade is no longer washed with warm light and sits in the cool blue evening light. Keep the windows and the pool lights as they are. Change nothing else.
```

---

## Part 3: Video walkthrough in Google Flow

Use **Frames to Video**. Drag one photo onto **"+ Add start frame"** and the next room's
photo onto **"+ Add end frame"**. Flow moves the camera from the first photo to the second,
so each clip ends exactly where the next one begins and the clips play as one continuous
walk through the house.

### Settings

| Setting | Use | Why |
| --- | --- | --- |
| Model | **Veo 3.1 Lite** | Supports first and last frames, at 4, 6 or 8 seconds. Veo 3.1 Fast and Veo 3.1 Quality are retired on 5 December 2026, so don't start on them. |
| Length | **8 s** for walk clips, **4 s** for light-switch clips | |
| Aspect ratio | Landscape (16:9) | |
| Resolution | Veo 3.1 Lite makes **720p**. Download the highest quality Flow offers. | The site plays video while moving between rooms and shows the sharp photo at each stop, so 720p is enough. |
| Sound | Anything | The site plays video muted. |

**Credits:** Veo 3.1 Lite costs 10 credits per clip (5 on Ultra), and everyone gets 50 free
credits a day, which is 5 clips. The full set below is 9 clips, about 90 credits: two days on
free credits, more if you redo some. Without a subscription, Flow may not let you generate
video from about 2 to 5 PM UTC (7:30 to 10:30 PM in India).

**Redo a clip if:** furniture melts or changes shape, a person or text appears, or the
picture flashes or jumps instead of moving smoothly.

### Walkthrough clips

Use the lights-on photos.

#### `walk-0-1.mp4`: garden to front door
Start frame `0-garden-on.jpg`, end frame `1-door-on.jpg`, 8 s.

```
Smooth, slow gimbal shot walking forward along the stone stepping-stones across the lawn to the villa's front door at blue hour, ending close in front of the walnut pivot door. Steady eye-level camera, realistic motion, ornamental grasses swaying gently in a light breeze. No people, no text.
```

#### `walk-1-2.mp4`: front door into the foyer
Start frame `1-door-on.jpg`, end frame `2-entrance-on.jpg`, 8 s.

```
The walnut pivot front door swings slowly open on its own and the camera glides forward through the doorway into the warmly lit entrance foyer. Smooth, steady, eye-level gimbal shot, realistic motion. No people, no text.
```

#### `walk-2-3.mp4`: foyer to living room
Start frame `2-entrance-on.jpg`, end frame `3-living-on.jpg`, 8 s.

```
The camera glides forward along the entrance foyer and turns gently into the spacious living room, revealing the walnut-slat TV wall and the boucle sofa. Smooth, steady, eye-level gimbal shot, realistic motion. No people, no text.
```

#### `walk-3-4.mp4`: living room to bedroom
Start frame `3-living-on.jpg`, end frame `4-bedroom-on.jpg`, 8 s.

```
The camera moves slowly through the living room and along a short corridor into the master bedroom, ending facing the bed with its glowing pendant lights. Smooth, steady, eye-level gimbal shot, realistic motion. No people, no text.
```

#### `walk-4-5.mp4`: bedroom to washroom
Start frame `4-bedroom-on.jpg`, end frame `5-washroom-on.jpg`, 8 s.

```
The camera turns away from the bed and glides through a doorway into the marble washroom, ending facing the vanity and the round backlit mirror. Smooth, steady, eye-level gimbal shot, realistic motion. No people, no text.
```

#### `walk-5-6.mp4`: up and out to the whole house
Start frame `5-washroom-on.jpg`, end frame `6-aerial.jpg`, 8 s.

```
The camera rises smoothly upward, out through the roof and into the night sky, pulling back to a high drone view of the whole villa glowing at night. Smooth cinematic movement. No people, no text.
```

### Light-switch clips

These show the product working: tap "lights on" in the tour and the room lights up. Start
on the **lights-off** photo and end on the **lights-on** photo of the same room, 4 s.

#### `lights-3.mp4`: living room
Start frame `3-living-off.jpg`, end frame `3-living-on.jpg`.

```
Static camera. The living room lights switch on one by one: first the ceiling spotlights above the walnut TV wall, then the warm glow behind the TV, then the ceiling panel light, warm light filling the room. Nothing else moves. No people, no text.
```

#### `lights-4.mp4`: bedroom
Start frame `4-bedroom-off.jpg`, end frame `4-bedroom-on.jpg`.

```
Static camera. The two pendant lights beside the bed fade on, then the soft strip of light under the bed, then the ceiling panel light, warm light filling the bedroom. Nothing else moves. No people, no text.
```

#### Optional: the other rooms
`lights-0.mp4` (garden), `lights-1.mp4` (front door), `lights-2.mp4` (foyer) and
`lights-5.mp4` (washroom). Same frames pattern. Replace the part in brackets:

```
Static camera. The [facade uplights / porch light / ceiling spotlights / mirror light and shower spotlights] switch on, warm light spreading across the scene. Nothing else moves. No people, no text.
```

### Opening shot (optional): `hero.mp4`
Start frame `0-garden-on.jpg`, no end frame, 8 s. Plays at the top of the page.

```
Very slow, steady push-in towards the villa at blue hour. The facade lights glow warmly, ornamental grasses sway gently in a light breeze and the pool water ripples softly. Smooth cinematic camera, eye level. No people, no text.
```

---

## Part 4: Curtains closed (made with vidIQ)

Made on 4 December 2026 with vidIQ image generation (it chose GPT Image 2.6), 12 credits each,
48 in all. Each edit was given the matching 16:9 web photo from `web/photos/` as its reference.
Saved straight into `web/photos/` as `3-living-closed-on.webp`, `3-living-closed-off.webp`,
`4-bedroom-closed-on.webp` and `4-bedroom-closed-off.webp` (2560 × 1440).

They line up with the originals (no shift or zoom), but the lit versions came back slightly
brighter overall, so the site only uses their curtain area (see `CURTAIN_AREA` in `js/tour.js`).

Living room (the lights-off version adds: "the room stays dim with every lamp and light switched
off, exactly as in the photo", and "dusky garden ... only faintly visible"):

```
Edit this photo. Keep the camera position, framing, room, furniture, materials and lighting exactly the same. Draw the sheer white curtains fully closed across the whole floor-to-ceiling window on the left, so the garden outside is only softly visible through the translucent fabric. The curtains hang in even, soft folds from the ceiling track to the floor. Change nothing else. Photorealistic, no text, no people.
```

Bedroom (the lights-off version adds the same "stays dim" sentence):

```
Edit this photo. Keep the camera position, framing, room, furniture, bed and lighting exactly the same. Draw soft beige pleated curtains fully closed across the window on the right, so the window and the view outside are hidden behind the fabric, matching the curtains behind the bed. Change nothing else. Photorealistic, no text, no people.
```

---

## File names

| Photos (`assets/tour/photos/`) | Clips (`assets/tour/video/`) |
| --- | --- |
| `0-garden-on.jpg`, `0-garden-off.jpg` | `walk-0-1.mp4` |
| `1-door-on.jpg`, `1-door-off.jpg` | `walk-1-2.mp4` |
| `2-entrance-on.jpg`, `2-entrance-off.jpg` | `walk-2-3.mp4` |
| `3-living-on.jpg`, `3-living-off.jpg` | `walk-3-4.mp4` |
| `4-bedroom-on.jpg`, `4-bedroom-off.jpg` | `walk-4-5.mp4` |
| `5-washroom-on.jpg`, `5-washroom-off.jpg` | `walk-5-6.mp4` |
| `6-aerial.jpg` | `lights-3.mp4`, `lights-4.mp4` |
| | Optional: `lights-0.mp4`, `lights-1.mp4`, `lights-2.mp4`, `lights-5.mp4`, `hero.mp4` |

PNG or WebP is fine too, as long as the name before the extension matches. Flow names its
downloads itself, so rename each file when you save it here.

## Sources (checked 3 December 2026)

- [Google Flow: models and supported features](https://support.google.com/flow/answer/16352836?hl=en)
- [Google Flow: create videos (computer)](https://support.google.com/flow/answer/16353334?hl=en&co=GENIE.Platform%3DDesktop)
- [Google Flow: manage your credits](https://support.google.com/flow/answer/16526234?hl=en)
- [Google Flow: create and edit images](https://support.google.com/flow/answer/16729550?hl=en)
- [Nano Banana Pro announcement, Google, 20 Nov 2025](https://blog.google/innovation-and-ai/products/nano-banana-pro/)
