# Luton Blinds — V7 revisions (client review, 7 December 2026)

This round implements the client's "Luton Blinds Website Review" document. Items marked "previously raised" were done first.

## What changed site-wide
- **New stylesheet `v7-revisions.css`**, loaded after `v6-revisions.css` on every page:
  - brighter heroes, with a soft shade only behind the text;
  - a split hero for portrait photos and diagrams;
  - a one-line trust ribbon;
  - long-form content blocks;
  - inspiration filters;
  - area cards, advice articles, legal pages, contact steps and video blocks.
- **New script `v7.js`** (inspiration page only) filters the gallery by product type.
- **Mega menu images:**
  - Blinds now uses a bright day & night kitchen (`assets/new/n228.webp`). It replaces the photo with the unfinished hook.
  - Shutters now uses a real shutters photo (`n185.webp`). It replaces the blinds photo.
  - Curtains is unchanged.
- **Curtain icons:**
  - Wave: a track with a wave-fold heading.
  - Pencil pleat: a pole, a gathered heading tape and flaring folds. It no longer uses the pleated *blind* icon.
  - Thermal: a curtain with a thermometer.
- **Curtain menu links** now go to the matching section: `made-to-measure-curtains.html#wave`, `#eyelet`, `#pencil-pleat`, `#pinch-pleat`, `#electric` and `#voile`, and `blackout-thermal-curtains.html#thermal`.
- **New photos:** 221 photos from "New pictures and videos" were converted to WebP in `assets/new/` (1600px, plus 2400px hero versions where useful). `n000`–`n230` follow the alphabetical order of the client's files.
- **Videos:** all 5 client videos are in `assets/video/`. Each is muted and looping, with a poster image:
  - `pleated-blind-in-use.mp4` on the Pleated page;
  - `made-to-measure-production.mp4` on the Home page;
  - `venetian-bedroom.mp4` on the Venetian page ("See Venetian blinds in a real room");
  - `venetian-large-windows.mp4` on the Commercial page ("Venetian blinds on large glazing");
  - `energy-savings.mp4` on the Blackout & Thermal Curtains page ("Help keep the warmth in"). The copy makes no savings figures or percentage claims.

## Voice note (WhatsApp, 7 Dec)
The Urdu voice note was transcribed. It says:
- the images are still low quality;
- the overlay is dark;
- wrong images appear under the wrong category;
- product text is very thin, often one vague line;
- images must stand out;
- the right image must be under the right category.

Actions taken:
- **Every photo on every page was checked by eye.** Labelled contact sheets of each page's images were reviewed against their section and card headings. The one repeated-looking photo, on the Blackout & Thermal page, was replaced.
- **Photo quality:**
  - 191 darker phone photos were given a gentle brightness, contrast and clarity lift.
  - 49 oversized client photos (up to 6720px) were reduced to 2048px so they load faster.
  - The originals are kept in `../v7-build/original-photos-before-enhance/`.
- **Overlays:** all page banners use the light overlay.
- **Thin text:** 66 short benefit cards (7–13 words) now have a second sentence with specific detail. Every product page is now 940–1,560 words.

## Second voice note (WhatsApp, 7 Dec): three new pages
The client asked for three more pages, mainly for SEO: "Different types of blinds explained in Luton", a Dunstable page and a Houghton Regis page. He also asked for them to be linked from the areas we cover.

- **`types-of-blinds-explained-luton.html`** (about 2,200 words). Its sections are:
  - a comparison table of 10 blind types: how each works, light control, blackout, what it's good for and what to bear in mind. On phones the table becomes one card per blind type;
  - detailed cards for every blind type, grouped as fabric blinds, slatted blinds, fitting systems and particular windows. Each card links to its product page;
  - light-filtering vs dim-out vs blackout fabrics;
  - choosing by room;
  - how blinds are operated;
  - a "Blinds for Luton homes" section listing Luton neighbourhoods;
  - FAQs.
- **`blinds-dunstable.html`** (about 1,300 words). It covers:
  - the local service;
  - the Dunstable areas and nearby villages we visit;
  - six product cards suited to local homes (bays, conservatories, lofts and more);
  - how it works;
  - why made to measure;
  - examples of our work;
  - local FAQs.
- **`blinds-houghton-regis.html`** (about 1,200 words). It has its own copy, with a "New home? Start here" section for new-build homes, its own areas list, product cards and FAQs.
- **Linking:**
  - the Dunstable and Houghton Regis cards on the Areas page link to their pages;
  - the Advice page links to the guide;
  - all three pages are in the footer of every page;
  - the three pages link to each other.
- **Banner readability:** a soft shade now sits only behind the banner text, with a crisper text shadow and a lightly tinted outline button. Bright photos stay bright, but the heading, lead text and buttons are readable on every banner.
- None of the pages make claims about prices, lead times, years in business or numbers of installs. The work photos are labelled "Examples of our work", with no claim about where they were taken.

## Page by page
- **Home:**
  - The trust ribbon is cut from 5 items to 4 on one line: Made to measure · Free home visit & quote · Free fitting · Fully guaranteed.
  - New photos for "Discover the collection", "Designed around your home", "Find a style you love" (the Perfect Fit tile is now a Perfect Fit venetian on French doors), the gallery, "A smarter way to live with light" (motorised blinds) and "Let's make your windows feel like home" (homeowner opening shutters).
  - The FAQ is unchanged.
- **All 21 product pages** were rebuilt with roughly 900–1,400 words each. Every page covers:
  - what the product is and how it looks;
  - the types available, each with a "Best for" line;
  - benefits, and where it works best (room by room);
  - specifications, FAQs and related products.

  No photo repeats within a page, and every photo was checked to show the product it is used for.
- **Specific fixes:**
  - **Vertical:** new hero, a 127mm card, no repeated fabric photo, and a commercial section.
  - **Wooden & Aluminium, and Day & Night:** bright heroes with a light overlay.
  - **Venetian:** the "You might also like" Pleated tile now shows a real pleated blind.
  - **Roman:** new hero and no repeats.
  - **Pleated:** split hero with a cellular pleated blind, the video, and no Perfect Fit venetians.
  - **Perfect Fit:** every photo is a Perfect Fit blind.
  - **Motorised:** new roof lantern and skylight section.
  - **Complete Blackout:** blackout photos only.
  - **Bay Window:** bay photos only.
  - **Bifold:** bifold and glazed-door photos; the roller system and frame-mounted tiles are corrected.
  - **Conservatory:** a conservatory hero.
  - **Commercial:** its own office hero.
  - **Plantation:** new hero, paragraphs for every style, a diagram for café style (lower half only), the waterproof card showing shutters, and no Roman blind.
  - **Shaped:** shutters only.
  - **Perfect Fit Shutters:** expanded Appearance and Function sections.
  - **Curtains:** fully rewritten around curtains, with a section per heading type.
- **Inspiration:** a bright hero and 526 photos, each tagged Blinds, Shutters or Curtains plus one of 16 product types. Visitors can filter by group and by type (e.g. `inspiration.html#roman`).
- **Contact:**
  - welcoming hero;
  - ways to get in touch;
  - the enquiry form;
  - what happens after you get in touch (4 steps, including the free home visit and quote);
  - areas covered.
- **Book:** new hero (fabric sample book).
- **Areas:** 27 towns in 5 regional groups. Each town has a card listing the products offered there.
- **Advice:** now explains its purpose and contains 4 complete guides on the page (Roman vs roller, bay windows, blackout, shutter materials). The cards link to them.
- **Terms:** the old-house photo is removed. The full terms are paraphrased from the Chiltern Blinds & Shutters terms and adapted, with UK consumer law added. **Draft: the client must confirm the figures.**
- **Privacy & Cookies:** a UK GDPR policy that matches what the site actually does (no analytics, Google Fonts only).

## For the client to supply or confirm
- **Café-style shutters:** no genuine photo was supplied, so the page uses a clear diagram. Please send real photos.
- **Roof lanterns:** no photo of a roof lantern blind was supplied, so the section uses skylight photos and makes no claim that they show lantern blinds.
- **Terms:**
  - deposit percentage
  - lead times
  - storage period
  - notice periods
  - guarantee lengths
  - charges
- **Privacy:** the legal business name. The enquiry and booking forms are still demonstrations and need connecting before launch.
- **Slat widths:** the 127mm and 89mm vertical photos were judged by eye.

- **Shutter warranties:** the wooden (5 years product, 1 year workmanship) and PVC composite (10 years product) lines come from the V6 pages and are repeated on the plantation, bay & shaped, café and waterproof pages.
- **Bifold roller tile:** the best available photo shows a roller blind above glazed French doors, not bifolds. Its caption says "glazed garden doors". A photo of a roller blind over real bifolds would be better.
- **More photos:** the voice note mentions a link with more photos and videos. It has not been received yet. When it arrives, the photos can go into the café-style shutters, roof lantern and bifold sections.

## Rebuilding
The pages were generated by a build script from content files, which are kept outside the site folder in `../v7-build/`. That folder also holds `v6-pages-backup/` (the 29 pages before this round) and `new-photo-index.tsv`, which maps `nXXX.webp` to the client's original file names. The script's paths point at a temporary folder, so to change copy later, edit the HTML directly. Each page's `<main>` is self-contained.

---

# V7.2 — client WhatsApp round (7 December 2026)

## Client items, each done
| # | Page | Client asked | Done |
|---|------|--------------|------|
| 1 | Roller | Motorised and Double roller cards should be photos, not icons | Motorised card: real motorised rollers (`n164`). Double roller card: real double roller (`n037`). |
| 2 | Roller | Inset with a hand on the chain (N229) should be a remote or another photo | Replaced by a motorised remote (`n013`). |
| 3 | Vertical | 127mm card (N214) shows curtains | Replaced by a long run of white verticals (`photo-0015`). N214 also removed from the Vertical filter on Inspiration. |
| 4 | Pleated | "Perfect Fit pleated" card (N058) is wrong | Replaced by real Perfect Fit pleated blinds on French doors (`photo-0154`). |
| 5 | Motorised | Editorial N169 and inset N170 are the same scene | Editorial is now a motorised conservatory (`n156`), inset is the remote (`n170`). |
| 6 | Motorised | Lantern section (N004 + 0014) should be motorised rollers, day & night, lantern or curtains | Now a roof lantern photo with a day & night kitchen inset (`n009`). |
| 7 | Complete blackout | 0161 is not a complete blackout blind | Replaced by a blackout skylight blind in its frame (`photo-0315`); the "as the photo shows" sentence was rewritten to match. |
| 8 | Complete blackout | "Specialist blackout systems" cards need proper images | BlocOut keeps its product image; Blind Screen and Motorised blackout cards now have photos. |
| 9 | Skylight | Roof lantern pictures (royalty-free) in the editorial and later | Editorial is a roof lantern, plus a new "From loft bedrooms to kitchen extensions" section with another lantern photo. |
| 10 | Skylight | "Motorised skylight" and "Roof lanterns" cards need pictures | Both now have photos. |
| 11 | All pages | Centre the text in the chips | Chips now centre the tick and text with even padding on both sides, on every page and screen size (`v7-revisions.css`, V7.2 block). |
| 12 | Plantation | "Full height" card should be an illustration like tier-on-tier and café | Now a full-height shutter SVG drawn in the same style. |
| 13 | Commercial | Sections for hospitals, schools, offices, businesses, contract work, sub-contracting, government & councils | New "Commercial blinds for every sector" section (`#sectors`, with cards `#offices`, `#schools`, `#healthcare`, `#businesses`, `#government`, `#landlords`) and a new "Contract work and sub-contracting" section (`#contract`, `#contract-work`, `#sub-contracting`). The chips under "Sectors we can help" link to each card. Two new FAQs (public bodies, sub-contracting). Meta description and intro updated. No accreditations, framework or approved-supplier claims were added. |

## Same kind of issue, fixed site-wide
Every page was checked photo by photo for the same room appearing twice, or a photo that doesn't match its card. Fixed:
- **Made-to-Measure Curtains:** thermal card and pelmets card showed the same room; the gallery and "You might also like" repeated the pencil-pleat bedroom. Pinch pleat and electric cards now show real pinch pleat and ceiling-track curtains.
- **Blackout & Thermal Curtains:** gallery and related card showed the same room.
- **Pleated:** the new Perfect Fit card no longer repeats the top-down/bottom-up photo.
- **Perfect Fit blinds:** "Where it works best" and gallery showed the same dining room.
- **Perfect Fit shutters:** editorial photo and inset were the same window (exactly the motorised issue); a gallery pair was also the same room.
- **Bay & shaped shutters:** hero and editorial were the same bedroom; inset and "Angled" card were the same loft window; two gallery photos repeated the cards.
- **Plantation shutters:** bay card and related card were the same bedroom.
- **Roman blinds:** "Where Roman blinds work best" and the gallery showed the same window twice.
- **Conservatory:** editorial and Perfect Fit card were the same conservatory.
- **Bifold doors:** hero and first card were the same kitchen.
- **Home page:** the Motorised and Roman cards repeated rooms used further down the page.
- **Commercial:** options cards refreshed (vertical, motorised, meeting rooms) and gallery refreshed so no room repeats.

## Stock photos
Where the client's folders had no suitable photo (roof lanterns, hospital, council, sub-contracting, pinch pleat, ceiling-track curtains, a Roman blind), royalty-free Unsplash photos were used. They are in `assets/stock/` with credits in `assets/stock/CREDITS.txt`, and can each be swapped for a real install photo later.

---

# V7.3 — client WhatsApp round 2 (7 December 2026)

| Page | Client said | Done |
|------|-------------|------|
| Perfect Fit Shutters | Top photos are wrong and repeated | None of the supplied photos show genuine Perfect Fit (frame-fitted) shutters; they are standard plantation shutters. The "What are Perfect Fit shutters?" photo pair is replaced by a clear illustration of a shutter fitted inside each sash of a uPVC window, with the handle, sill and wall left clear. |
| Perfect Fit Shutters | "Function" and "Doors and balconies" pictures are incorrect | Both are now illustrations: one shutter in three positions (louvres open, closed, opening with the window), and French doors with a shutter inside the glass of each door. The "Appearance" card is now an illustration comparing a standard shutter with a Perfect Fit shutter. The "Where they work best" photo and the gallery of standard shutters were removed, so the page no longer shows any plantation shutters as Perfect Fit. The hero (shutters fitted within the glass of French doors) stays. |
| Made-to-Measure Curtains | Voile card shows blackout curtains; use that photo under Blackout and a voile photo under Voile | Done: Voile shows sheer voile curtains (`n187`), Blackout shows the client's blackout curtains (`n068`). |
| Made-to-Measure Curtains | Include information on the curtain types in the Curtains menu on this page (wave, pinch pleat, voile, pencil pleat and others) | The short style cards are replaced by a full "Curtain types explained" guide: pencil pleat, wave, eyelet, pinch pleat, voile, blackout, thermal and electric. Each has a photo, two paragraphs and "Hangs from / The look / Best for" facts, with jump links at the top. The menu links (`#wave`, `#eyelet`, `#pencil-pleat`, `#pinch-pleat`, `#electric`, `#voile`) land on the matching section, and the "Options" tab in the page bar points to the guide. |

Also: the Plantation page's "You might also like" card for Perfect Fit Shutters no longer uses the balcony shutter photo.

---

# V7.4: full photo audit (7 December 2026)

The client's last round was about photos that showed the wrong product or repeated a room, so every photo on every page and in every Inspiration filter was checked close up against what its section names. These were found and fixed:

| Where | Problem | Fix |
|-------|---------|-----|
| Pleated Blinds: "Perfect Fit pleated" card | Photo was a Perfect Fit **Venetian** (ladder strings visible), not pleated | Replaced with a genuine Perfect Fit pleated blind on a patio door (`n140`) |
| Bay & Shaped Shutters: top photo; Plantation Shutters: related card | Photo (`n049`) was white **wooden Venetian blinds** in a bay, not shutters | Replaced with real bay shutters (`0239` top, `0231` related card); the curved-bay card now uses `0234` so no room repeats |
| Skylight Blinds | Three Unsplash roof-lantern photos and a rooflight photo showed bare glass with **no blinds** | "What are skylight blinds?" now shows the client's loft with two blackout skylight blinds (`0014`); "Where they work best" shows the client's pleated conservatory roof blinds (`n106`); "Motorised" shows the Somfy remote; the "Roof lanterns" card is an illustration of a lantern with a blind made for each glazed panel |
| Motorised Blinds: roof-lantern section | Same bare-glass lantern photo, and an unrelated kitchen inset | Replaced with the same lantern illustration |
| Conservatory Blinds | Hero and "Side window and door blinds" card were the **same conservatory** | Card now shows white verticals across glazed garden doors (`n147`) |
| Blackout & Thermal Curtains | Editorial and "Blackout and thermal combined" card were the **same room** | Card now shows heavy lined navy curtains (`0032`) |
| Made-to-Measure Curtains | Thermal row photo was mostly a Venetian blind; pelmet photo and a related card were the same room | Thermal row uses `0032`; related card uses `0394` |
| Commercial Blinds: top photo | A bank's name was readable on the building outside the window | Photo cropped so no third-party branding shows |
| Home page | "Motorised & Smart" card used a conservatory photo with no evidence it is motorised; "Plantation" card used the Perfect Fit shutters photo | Motorised card shows the Somfy remote; Plantation card shows full-height plantation shutters (`n225`) |
| Perfect Fit Blinds | Alt text called a standard window Venetian "Perfect Fit" | Alt text corrected |

**Inspiration filters**: photos moved to the right filter:
- `0305`, `0276`, `0076` and `0206` are wooden Venetians (they had been in Shutters, Roman and Day & Night).
- `n206` is a shutter (it had been in Venetian).
- `0372` and `0374` are Roman blinds (they had been in Roller).
- `0298` is a day and night blind (it had been in Blackout).
- `0131` (not a shutter) and `n073` (no blind visible) were removed.

The five unused bare-glass stock photos were deleted from `assets/stock/` and from `CREDITS.txt`.

**Still needs real photos from the client:** genuine Perfect Fit shutters and a roof lantern with blinds fitted. Until then those two subjects use illustrations, not other products' photos.

## V7.5: client WhatsApp (favicon, Harlington, Perfect Fit shutter photo)

| Request | What changed |
|---|---|
| "The small icon in the logo should be favicon" | New favicon made from the arched blinds icon in the approved logo: `favicon.ico`, `favicon.svg`, `favicon-32.png`, `apple-touch-icon.png` (phones' home screen) and `icon-192.png`. All 33 pages link to it. |
| "Did you add pages for Dunstable, Houghton Regis and Harlington?" | Dunstable and Houghton Regis pages were already live. **New page: `blinds-harlington.html`**, covering Harlington and nearby villages (Toddington, Westoning, Sharpenhoe, Upper Sundon, Chalton, Barton-le-Clay, Flitwick). It has the same structure as the other two local pages and uses only the client's own photos. It is linked from every footer, the Areas page (Harlington card), the Dunstable and Houghton Regis pages and the Types of Blinds guide. |
| Perfect Fit shutter photo ("This is perfect fit shutter blind") | Waiting for the original photo file. The WhatsApp screenshot is too small (about 240×320) to use on the site. Once received it goes on the Perfect Fit Shutters page. |

## V7.6: client WhatsApp (cookie notice, Christmas offer)

| Request | What changed |
|---|---|
| Perfect Fit shutter photo | Client will upload it later. The page is unchanged for now. |
| "Could we have the cookies notice and pop up?" | A cookie notice now pops up on the first visit to any page, with **Accept all** and **Essential only** buttons given equal weight. The choice is remembered for 12 months (browser local storage, `lb-cookie-consent`). A **Cookie settings** link at the bottom of every page and on the Privacy page reopens it. The Privacy & Cookies page explains this. The site still sets no tracking cookies. If analytics are added later, load them only when `window.LBConsent.analytics()` is true (or on the `lb-cookie-consent` event). Code: `v7-site.js` plus styles in `v7-revisions.css`. |
| Christmas promotional hero ("up to 50% off") | **Christmas Sale: up to 50% off** hero on the home page, plus an offer line in the top bar of every page (also shown on phones). The normal hero is kept and returns **automatically after 15 January 2027**. The offer runs from 1 December 2026 to the end of 15 January 2027 (client request) (`PROMO_START` / `PROMO_END` in `build.py`). Preview links: `index.html?promo=on` / `?promo=off`. Small print: "Selected products only. Ask us for details when you book." Photo: Unsplash (credit in `assets/stock/CREDITS.txt`). |

**Client to confirm:** which products are included in the offer and whether the end date is right. UK pricing rules require "up to 50% off" to be genuine: some products must really be 50% off a price they were actually sold at.

## V7.7: client WhatsApp
- Christmas offer now runs until the end of **15 January 2027**; the normal home page hero and top bar return automatically on 16 January.
- Phones: the section tabs under the page banner (Overview, Options, Gallery, Questions, Book) were cut off on the right. On screens up to 620px wide they now sit in equal columns, icon above label, so every tab is visible without scrolling. Checked at 375px and 320px wide.

## V7.8: Privacy page on phones
- The cookie table on the Privacy & Cookies page was wider than a phone screen, so the whole page could be dragged sideways. On screens up to 620px wide the table now scrolls inside its own box and the page stays put. Found while checking every page at 390px wide.
