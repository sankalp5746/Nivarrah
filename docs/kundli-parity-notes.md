# AstroSage Kundli Parity & Reference Specifications

## 1. Executive Summary & Objective
This specification document outlines the exact parameters, input schemas, astronomical calculation conventions, planetary position formats, Vimshottari Dasha algorithms, divisional chart mappings (Shodashvarga), and UI/UX conventions benchmarked against AstroSage's public Kundli and Astrology Software engine.

---

## 2. Supported Input Fields & Validation

### Primary Fields
| Field | UI Element | Format / Range | Mandatory | Verification / Notes |
|---|---|---|---|---|
| `name` | Text input | String, max 50 chars | Yes | Displayed in report header |
| `sex` / `gender` | Dropdown or toggle | `'Male'` \| `'Female'` | Yes | Default: `'Male'` |
| `day` | Number / select | 1 – 31 | Yes | Validated against month & leap years |
| `month` | Number / select | 1 – 12 | Yes | Gregorian calendar month |
| `year` | Number / select | 1800 – 2100 | Yes | 4-digit year |
| `hrs` | Number / text | 0 – 23 | Yes | 24-hour format |
| `min` | Number / text | 0 – 59 | Yes | Minutes |
| `sec` | Number / text | 0 – 59 | Yes | Seconds (never truncated/rounded) |
| `place` | Searchable autocomplete | String with geocoding | Yes | Min 3 chars for search |
| `latdeg`, `latmin`, `latns` | Number & Select | 0–90°, 0–59', `'N'` \| `'S'` | Yes | Resolved from place or manual entry |
| `longdeg`, `longmin`, `longew`| Number & Select | 0–180°, 0–59', `'E'` \| `'W'` | Yes | Resolved from place or manual entry |
| `timezone` | Number / text | e.g., 5.5 for IST | Yes | Historical offset (+/- hours from UTC) |

### Advanced Settings
| Setting | Options / Range | Default in AstroSage | Notes |
|---|---|---|---|
| `ayanamsa` | 0: N.C. Lahiri (Chitrapaksha)<br>1: K.P. New<br>2: K.P. Old<br>3: B.V. Raman<br>4: K.P. Khullar<br>5: Sayan (Tropical) | **0: N.C. Lahiri** (Verified) | Sidereal zodiac default across all AstroSage charts |
| `charting` | 0: North Indian<br>1: South Indian<br>2: East Indian | **0: North Indian** (Verified) | View presentation style; underlying data invariant |
| `dst` | 0, 1, 2 | **0** (Verified) | Daylight Saving Time offset in hours |
| `kphn` | 0–249 | 0 | KP Horary Number (optional for KP) |
| `languagecode`| 0: English, 1: Hindi | 0 (English) | Localization for sign/nakshatra/planet names |
| `node_calc` | Mean Node vs True Node | **Mean Node** (Verified in standard Kundli) | Rahu & Ketu mean lunar node at 180° opposition |

---

## 3. Verified Reference Case: 15-Aug-1990 10:30:00 AM, New Delhi

### Birth Details Summary
- **Local Time**: August 15, 1990, 10:30:00 (Wednesday)
- **Place**: New Delhi, India
- **Coordinates**: Latitude 28° 39' N (28.65°), Longitude 77° 12' E (77.20°)
- **Time Zone**: +5.5 (IST)
- **Normalized UTC / GMT instant**: 1990-08-15 05:00:00 UTC
- **Julian Day**: 2448119.20833
- **Local Mean Time (LMT)**: 10:08:48 (LMT correction: -00:21:12 from 82°30' standard meridian)
- **Sidereal Time (RAMC / LAST)**: 07:42:09
- **Obliquity of Ecliptic**: 23° 26' 26"
- **Ayanamsa (Lahiri)**: 23° 43' 32" (023-43-32)
- **Sunrise**: 05:50:08, **Sunset**: 19:01:20
- **Tithi**: Krishna Dashami, **Yoga**: Vyaghata, **Karan**: Vanij
- **Balance of Dasha at Birth**: **Moon 3 Years, 3 Months, 21 Days**
- **Lagna (Ascendant)**: Virgo (Kanya), Lord: Mercury
- **Moon Sign (Rashi)**: Taurus (Vrishabha), Lord: Venus
- **Birth Nakshatra**: Rohini, Pada 3, Lord: Moon

### Planetary Positions (Graha Spashta)
| Graha | Sign | Degree (D-M-S) | Nakshatra | Pada | Motion | Dignity / Relation |
|---|---|---|---|---|---|---|
| **Ascendant (Lagna)** | Virgo (6) | 28° 41' 26" | Chitra | 2 | Direct | — |
| **Sun (Surya)** | Cancer (4) | 28° 24' 04" | Ashlesha | 4 | Direct | Friendly |
| **Moon (Chandra)** | Taurus (2) | 18° 55' 23" | Rohini | 3 | Direct | Exalted |
| **Mars (Mangal)** | Aries (1) | 27° 27' 50" | Krittika | 1 | Direct | Own sign |
| **Mercury (Budha)** | Leo (5) | 25° 26' 59" | Purva Phalguni | 4 | Direct | Friendly |
| **Jupiter (Guru)** | Cancer (4) | 05° 34' 59" | Pushya | 1 | Direct | Exalted |
| **Venus (Shukra)** | Cancer (4) | 07° 51' 08" | Pushya | 2 | Direct | Enemy |
| **Saturn (Shani)** | Sagittarius (9) | 26° 07' 40" | Purva Ashadha | 4 | **Retrograde (R)** | Neutral |
| **Rahu (North Node)** | Capricorn (10) | 12° 45' 00" | Shravana | 1 | Retrograde | — |
| **Ketu (South Node)** | Cancer (4) | 12° 45' 00" | Pushya | 3 | Retrograde | — |
| **Uranus** | Sagittarius (9) | 12° 19' 28" | Mula | 4 | Retrograde | — |
| **Neptune** | Sagittarius (9) | 18° 25' 03" | Purva Ashadha | 2 | Retrograde | — |
| **Pluto** | Libra (7) | 21° 19' 51" | Vishakha | 1 | Direct | — |

---

## 4. Shodashvarga (Divisional Charts) Mappings
From AstroSage's verified Shodashvarga Table (`shodashvargatable.asp`):
Signs: 1=Aries, 2=Taurus, 3=Gemini, 4=Cancer, 5=Leo, 6=Virgo, 7=Libra, 8=Scorpio, 9=Sagittarius, 10=Capricorn, 11=Aquarius, 12=Pisces.

| Varga | Chart Name | Lagna | Sun | Moon | Mars | Merc | Jup | Ven | Sat | Rahu | Ketu |
|---|---|---|---|---|---|---|---|---|---|---|---|
| **D1** | Rashi / Lagna | 6 | 4 | 2 | 1 | 5 | 4 | 4 | 9 | 10 | 4 |
| **D2** | Hora | 5 | 5 | 5 | 4 | 4 | 4 | 4 | 4 | 4 | 4 |
| **D3** | Drekkana | 2 | 12 | 6 | 9 | 1 | 4 | 4 | 5 | 2 | 8 |
| **D4** | Chaturthamsa | 3 | 1 | 8 | 10 | 2 | 4 | 7 | 6 | 1 | 7 |
| **D7** | Saptamamsa | 6 | 4 | 12 (0) | 7 | 10 | 11 | 11 | 3 | 6 | 12 (0)|
| **D9** | Navamsa | 6 | 12 | 3 | 9 | 8 | 5 | 6 | 8 | 1 | 7 |
| **D10**| Dashamamsa | 11 | 9 | 4 | 10 | 1 | 1 | 2 | 5 | 10 | 4 |
| **D12**| Dwadashamamsa| 5 | 3 | 9 | 11 | 3 | 6 | 7 | 7 | 3 | 9 |
| **D16**| Shodashamamsa| 12 | 4 | 3 | 3 | 6 | 3 | 5 | 10 | 7 | 7 |
| **D20**| Vimsamamsa | 12 | 7 | 9 | 7 | 1 | 4 | 6 | 10 | 9 | 9 |
| **D24**| Chaturvimsamamsa | 2 | 2 | 7 | 2 | 1 | 8 | 10 | 1 | 2 | 2 |
| **D27**| Saptavimsamamsa | 5 | 11 | 9 | 1 | 11 | 3 | 5 | 12 | 3 | 9 |
| **D30**| Trimsamamsa | 8 | 8 | 12 | 7 | 7 | 6 | 6 | 7 | 12 | 12 |
| **D40**| Khavedamsha | 9 | 8 | 8 | 1 | 10 | 2 | 5 | 11 | 11 | 11 |
| **D45**| Akshvedamsha | 4 | 7 | 9 | 6 | 7 | 9 | 12 | 12 | 8 | 8 |
| **D60**| Shashtiamsha | 3 | 12 | 3 | 7 | 7 | 3 | 7 | 1 | 11 | 5 |

---

## 5. Vimshottari Dasha System

### The 120-Year Planetary Sequence & Periods
1. **Ketu**: 7 years (Nakshatras: 1, 10, 19 — Ashwini, Magha, Mula)
2. **Venus (Shukra)**: 20 years (Nakshatras: 2, 11, 20 — Bharani, Purva Phalguni, Purva Ashadha)
3. **Sun (Surya)**: 6 years (Nakshatras: 3, 12, 21 — Krittika, Uttara Phalguni, Uttara Ashadha)
4. **Moon (Chandra)**: 10 years (Nakshatras: 4, 13, 22 — Rohini, Hasta, Shravana)
5. **Mars (Mangal)**: 7 years (Nakshatras: 5, 14, 23 — Mrigashira, Chitra, Dhanishta)
6. **Rahu**: 18 years (Nakshatras: 6, 15, 24 — Ardra, Swati, Shatabhisha)
7. **Jupiter (Guru)**: 16 years (Nakshatras: 7, 16, 25 — Punarvasu, Vishakha, Purva Bhadrapada)
8. **Saturn (Shani)**: 19 years (Nakshatras: 8, 17, 26 — Pushya, Anuradha, Uttara Bhadrapada)
9. **Mercury (Budha)**: 17 years (Nakshatras: 9, 18, 27 — Ashlesha, Jyeshtha, Revati)

### Balance of Dasha at Birth Formula
Given sidereal Moon longitude $\lambda_{Moon}$:
Each nakshatra spans $13^\circ 20' = 800'$ of arc.
Nakshatra index: $N = \lfloor \lambda_{Moon} / (13^\circ 20') \rfloor$.
Elapsed arc within nakshatra: $\Delta = \lambda_{Moon} \pmod{13^\circ 20'}$.
Balance fraction remaining: $F_{rem} = 1 - \frac{\Delta}{13^\circ 20'}$.
Total years of birth nakshatra lord: $Y_{lord}$.
Balance at birth: $Y_{bal} = F_{rem} \times Y_{lord}$ years.
Converted to Years, Months (30 days/month or calendar months), and Days.

For our test case:
Moon = 18° 55' 23" Taurus = 48° 55' 23" absolute sidereal longitude.
Rohini spans from 40° 00' 00" to 53° 20' 00".
Elapsed in Rohini = 8° 55' 23" = 535.3833'.
Total span = 800'.
Remaining = 800' - 535.3833' = 264.6167'.
Remaining fraction = 264.6167 / 800 = 0.33077.
Lord of Rohini is Moon (10 years).
Balance of Moon dasha = 0.33077 * 10 = 3.3077 years = 3 Years, 3 Months, 21 Days!
**Exact match with AstroSage's displayed "MOON 3 Y 3 M 21 D"!**

Subsequent Mahadasha order:
- Moon: Birth until 1993-12-06
- Mars (7y): 1993-12-06 to 2000-12-06
- Rahu (18y): 2000-12-06 to 2018-12-06
- Jupiter (16y): 2018-12-06 to 2034-12-06
- Saturn (19y): 2034-12-06 to 2053-12-06
- Mercury (17y): 2053-12-06 to 2070-12-06
- Ketu (7y): 2070-12-06 to 2077-12-06
- Venus (20y): 2077-12-06 to 2097-12-06
- Sun (6y): 2097-12-06 to 2103-12-06

---

## 6. Astronomical Calculation Engine & Licensing Evaluation

### Licensing Analysis
1. **Swiss Ephemeris (`swisseph`)**:
   - Licensed under GNU Affero GPL (AGPL v3) or proprietary commercial license purchased from Astrodienst AG (minimum 700 CHF for commercial web service).
   - Linking AGPL v3 libraries requires the surrounding web application to be open-sourced under AGPL v3 if distributed or hosted over a network.
   - Requires C/C++ compilation toolchain (node-gyp / MSVC) or heavy WASM binary bundles.

2. **`astronomy-engine` (Don Cross)**:
   - Permissive **MIT License**, zero legal risk or copyleft restrictions for Nivarrah website and commercial deployment.
   - Zero external binary dependencies; runs in 100% pure JavaScript/TypeScript in Node.js and the browser.
   - Rigorously tested against NASA JPL Horizons ephemerides down to sub-arcsecond accuracy across 1800–2100.
   - Computes:
     - Geocentric apparent ecliptic coordinates with light-time aberration and IAU 2006 precession/nutation.
     - Accurate lunar position using ELP2000-82B.
     - Obliquity of the ecliptic, Greenwich Mean & Apparent Sidereal Time (GMST/GAST).
     - Geographic Ascendant (Lagna) calculation.
     - Mean and true lunar nodes (Rahu and Ketu).
   - High-precision Chitrapaksha Lahiri Ayanamsa formulation:
     $A(t) = \text{Ayanamsa}_{\text{J2000}} + \frac{d\text{precession}}{dt} \times T$.

---

## 7. Chart Rendering Specifications

### Supported Chart Styles
1. **North Indian (Diamond Layout)**:
   - Fixed houses: House 1 is always top diamond, counter-clockwise 1 to 12.
   - Rashi numbers (1 to 12) placed inside each house according to calculated Ascendant sign.
   - Planet labels and degrees placed in their respective houses.
2. **South Indian (Square Grid Layout)**:
   - Fixed signs: Pisces top-left-center, Aries top-second, Taurus top-third, Gemini top-right, etc., in clockwise order.
   - Ascendant marked clearly with "Asc" or diagonal sash / "Lagna".
   - Houses counted clockwise starting from the Ascendant's sign.
3. **East Indian (Sunburst / Diamond Layout)**:
   - Fixed signs counter-clockwise starting from top-middle or left-middle.
   - Lagna and planets labeled in their respective signs.

### High Legibility & Responsive Features
- Scalable Vector Graphics (`<svg>`) with crisp rendering on all DPIs.
- Collision avoidance / vertical stacking when multiple grahas share one house.
- Color coding per planet matching sacred tradition and high-contrast readability.
- Retrograde markers (`*` or `[R]`).
- Degree superscript or subtext (`18°55'`).
- Export to PNG / SVG / Print.
