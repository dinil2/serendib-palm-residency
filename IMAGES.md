# Image Assets Guide (`IMAGES.md`)

Place all generated or photographed hotel assets under `/public/images/` using the exact filenames below. Until an image file exists on disk, `ImageWithFallback` displays an editorial Ceylon-green & warm-gold gradient placeholder with zero broken image icons.

## Consistent Gemini / Nano Banana Style Line

Append this style line to every prompt so all generated photos share consistent colour grading and lighting:

> `Photorealistic hospitality photography, warm natural light, 3-star boutique hotel in Kandy, Sri Lanka, tropical hill-country setting, shot on a full-frame camera, 16:9, no text, no people's faces.`

---

## 1. Hero Slideshow (`/public/images/hero/`) — `1920 × 1080` WebP (under 250 KB each)

| Filename | Desired Shot |
|---|---|
| `hero/hero-1.webp` | Exterior of a modern 3-storey boutique hotel framed by palms and misty green Kandy hills at golden hour. |
| `hero/hero-2.webp` | Bright sunlit lobby with warm teak timber accents, brass lanterns, and a Ceylon tea welcome table. |
| `hero/hero-3.webp` | Rooftop terrace or plunge deck at sunrise overlooking misty hill-country mountains. |
| `hero/hero-4.webp` | Private wooden balcony looking out over lush Kandy hills with two cups of morning tea. |
| `hero/hero-5.webp` | Open-verandah dining area set for an authentic Sri Lankan breakfast with tropical fruit. |
| `hero/hero-6.webp` | Hotel exterior at twilight/night with warm glowing entrance lights and tropical foliage. |

## 2. Rooms (`/public/images/rooms/`) — `1400 × 960` WebP

Generate 3 angles per room: `-1` (bed & room interior), `-2` (clean modern rain-shower bathroom), `-3` (window or balcony view).

- **Standard Garden Room:** `rooms/standard-1.webp`, `rooms/standard-2.webp`, `rooms/standard-3.webp`
- **Deluxe Hill Room:** `rooms/deluxe-1.webp`, `rooms/deluxe-2.webp`, `rooms/deluxe-3.webp`
- **Superior Balcony Room:** `rooms/superior-1.webp`, `rooms/superior-2.webp`, `rooms/superior-3.webp`
- **Family Palm Suite:** `rooms/family-1.webp`, `rooms/family-2.webp`, `rooms/family-3.webp`
- **Executive Kandyan Suite:** `rooms/executive-1.webp`, `rooms/executive-2.webp`, `rooms/executive-3.webp`

## 3. Dining (`/public/images/dining/`) — `1200 × 825` WebP

| Filename | Desired Shot |
|---|---|
| `dining/restaurant.webp` | Open-air hill-country hotel restaurant verandah set with linen and warm brass lamps. |
| `dining/breakfast.webp` | Traditional Sri Lankan morning spread with string hoppers, fruit platter, and Ceylon teapot. |
| `dining/rice-curry.webp` | Authentic Kandyan rice and five colourful curries served in handmade clay pots. |
| `dining/kottu.webp` | Sizzling Sri Lankan kottu roti garnished with curry leaves on a warm cast-iron plate. |
| `dining/hoppers.webp` | Crisp lace-edged egg hoppers with fiery lunu miris and coconut sambol. |

## 4. Experiences (`/public/images/experiences/`) — `1200 × 750` WebP

| Filename | Desired Shot |
|---|---|
| `experiences/temple.webp` | Temple of the Sacred Tooth Relic (Sri Dalada Maligawa) glowing softly at dusk by Kandy Lake. |
| `experiences/gardens.webp` | Royal Palm Avenue and lush greenery at Royal Botanic Gardens, Peradeniya. |
| `experiences/tea.webp` | Rolling emerald Ceylon tea plantation rows in Hanthana hills with morning mist. |
| `experiences/train.webp` | Iconic blue Sri Lankan hill-country train winding across a scenic stone viaduct. |
| `experiences/trek.webp` | Misty cloud-forest hiking trail and waterfall in the Knuckles Mountain Range. |
| `experiences/dance.webp` | Traditional Kandyan cultural performance lighting and ornate ceremonial drums (no close-up faces). |

## 5. About & Brand (`/public/images/about/` & root)

| Filename | Dimensions | Desired Shot |
|---|---|---|
| `about/story-1.webp` | `900 × 1200` (3:4 portrait) | Arched hotel verandah framed by tropical palms looking over misty Kandy ridge. |
| `about/story-2.webp` | `800 × 500` (16:10) | Close-up of a handcrafted brass Ceylon tea pot pouring golden tea into a ceramic cup. |
| `og-image.jpg` | `1200 × 630` JPG | Signature golden-hour hero exterior for WhatsApp/Facebook link previews. |

## 6. Gallery (`/public/images/gallery/`) — `1000 × 1000` / `1200 × 900` / `900 × 1200` WebP

- `gallery/g-01.webp` through `gallery/g-16.webp`: Mix of exterior views (`g-01`, `g-04`, `g-09`, `g-14`), rooms (`g-02`, `g-05`, `g-08`, `g-10`), dining (`g-03`, `g-07`, `g-11`, `g-15`), and facilities (`g-06`, `g-12`, `g-13`, `g-16`).
