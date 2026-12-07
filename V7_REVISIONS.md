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
