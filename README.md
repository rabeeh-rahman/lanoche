# LA NOCHE — Specialty Coffee & Nocturnal Roastery
### High-End Editorial Showcase Website (Jazean Coffee-Inspired)

An editorial showcase website for **"La Noche"** (*The Night*), an artisanal nocturnal specialty coffee sanctuary and roastery. Designed to immerse guests in slow late-night conversations, manual slow-bar pour-overs, private study suites, live football match screenings, and analog vinyl listening sessions.

---

## 🎨 Aesthetic & Design Tokens

- **Nocturnal Artisanal Palette**:
  - `Deep Espresso Charcoal`: `#12100E` & `#1C1917`
  - `Warm Parchment / Cream`: `#F7F4EF` & `#FAF8F5`
  - `Roasted Terracotta / Amber`: `#B86B35` & `#D48446`
  - `Muted Sand / Glass Borders`: `#E5DEC9` & `rgba(229, 222, 201, 0.12)`
- **Typography Pairing**:
  - Headings & Editorial Display: **Cormorant Garamond** & **Playfair Display** (refined high-contrast serifs with elegant italics).
  - Body & Micro-UI: **Plus Jakarta Sans** (clean, geometric sans-serif).
- **Motion & Dynamics**:
  - **Lenis Smooth Inertial Scrolling**: Fluid, natural momentum scrolling.
  - **Deliberate Pacing Transitions**: `800ms–1000ms` cubic-bezier easing (`cubic-bezier(0.2, 0.8, 0.2, 1)`).
  - **True Magnetic Physics**: Interactive buttons gently gravitate towards the user's cursor on hover.
  - **Atmospheric Rising Steam**: Real-time canvas particle system simulating delicate curls of coffee steam and drifting warm amber embers in the hero.
  - **Ambient Nocturne Audio (432Hz)**: Zero-dependency Web Audio API capsule playing synthesized warm vinyl crackle and soothing atmospheric tone.

---

## 📂 Project Architecture

```
d:\websites\Lanoche\
├── index.html          # Semantic HTML5 editorial showcase structure
├── css/
│   └── style.css       # Complete design tokens, typography, layouts & animations
├── js/
│   └── main.js         # Interactive engine (Lenis, filters, steam, audio, map, WhatsApp)
├── serve.js            # Lightweight Node.js local preview server (port 3456)
└── README.md           # Documentation & customization guide
```

---

## 🏛️ Sections Overview

1. **Minimalist Sticky Header**:
   - Transparent-to-frosted glass transition on scroll (`backdrop-filter: blur(16px)`).
   - "LA NOCHE" wordmark with subtext.
   - Anchor navigation links (*Story, Menu, Facilities, Events, Journal, Visit Us*).
   - **Nocturne 432Hz Sound Capsule**: One-click ambient vinyl ambiance generator.
   - Direct WhatsApp pill button & mobile slide-out drawer.

2. **Full-Bleed Atmospheric Hero**:
   - Moody low-key lighting slow-pour backdrop with dark warm radial vignettes.
   - Live rising steam canvas overlay.
   - Live status pill: *"Open Tonight • 4:00 PM – 3:00 AM • Single-Origin Roastery"*.
   - Headline: *"Crafted for the Night. Brewed for the Soul."* with staggered entrance.
   - Pulsing mouse scroll-down indicator.

3. **Our Story (Editorial Split Layout)**:
   - Asymmetric 2-column layout celebrating late-night coffee culture and slow conversations.
   - Pull-quote and craft metric counters: **88+ SCA Cup Score**, **100% Single Origin Microlots**, and **3 AM Nightly Sanctuary**.
   - Parallax image composition with roasting drum and café interior.

4. **Curated Coffee & Products Showcase**:
   - Category filter pills: *All Selections, Signature Roasts, Manual Brews, Cold Elixirs, Pastries & Bites, Retail Beans*.
   - **Dual View Modes**: Switch seamlessly between **3-Column Editorial Grid** and **Horizontal Tasting Reel** with smooth scroll arrows.
   - Interactive **Details Modal** displaying full tasting profile, terroir, and extraction notes.

5. **The Facilities (Interactive Tabs & 4-Card Grid)**:
   - **Private Rooms**: Soundproof study and meeting lounges with acoustic wood slats.
   - **Live Match Arena**: Sports theater with 180" 4K laser projection display and Dolby Atmos surround sound.
   - **Acoustic & Vinyl Lounge**: Analog listening room with vintage turntables and weekly live unplugged sets.
   - **Late-Night Patio & Roastery Bar**: Starlit open-air courtyard with fire pits and open slow bar.
   - View mode toggle between **Interactive Showcase** and **All 4 Spaces Grid**.

6. **Special Events & Live Schedule**:
   - Sleek timeline cards for Champions League screenings, Friday acoustic sessions, Saturday cupping workshops, and Sunday vinyl nights.
   - Direct "Reserve via WhatsApp" buttons with pre-filled event-specific messages.

7. **The Roastery Journal**:
   - 3-column editorial articles on night roasting, Yemeni mountain terraces, and midnight creative rituals.

8. **Location, Hours & Stylized Dark Map**:
   - Nocturnal opening hours table (*Daily: 4:00 PM – 3:00 AM*), address, valet parking details.
   - Direct WhatsApp connect card with instant concierge links.
   - **Dual Map Modes**: Switch between the **Leaflet Dark Matter interactive map** and the **Google Maps Embed iframe**.

9. **Floating WhatsApp Action Concierge**:
   - Persistent floating button in bottom-right with animated pulse ring.
   - Quick-action concierge popup: *Reserve Table, Book Private Room, Match Arena, Directions & Valet*.

---

## 🛠️ Customization Guide

### 1. Update WhatsApp Phone Number & Details
Open [`js/main.js`](file:///d:/websites/Lanoche/js/main.js#L12-L33) and edit the `LA_NOCHE_CONFIG` object:
```javascript
const LA_NOCHE_CONFIG = {
  whatsappNumber: "966501234567",       // Your phone number without '+' or spaces
  whatsappFormatted: "+966 50 123 4567",
  shopName: "La Noche Specialty Coffee & Roastery",
  address: "7422 King Fahd Road, Al Olaya District, Riyadh 12214",
  openingHours: "Daily: 4:00 PM – 3:00 AM",
  coordinates: [24.7088, 46.6775],      // Your café's latitude and longitude
};
```

### 2. Swapping Images
In [`index.html`](file:///d:/websites/Lanoche/index.html), search for `https://images.unsplash.com/...` and replace with your own photo URLs or local file paths (e.g. `assets/images/hero.jpg`).

### 3. Pasting Your Google Maps Embed Code
In [`index.html`](file:///d:/websites/Lanoche/index.html), locate `#google-maps-embed` and paste your Google Maps `<iframe>` directly into the layer.

---

## 🚀 Running Locally

- **Option A (Direct File)**:
  Double-click `index.html` in your file explorer to open it in any modern browser.
- **Option B (Node Server)**:
  Run `node serve.js` and visit `http://localhost:3456/`.
