# Power in Motion · 权力迁徙图

An English-first, bilingual digital humanities atlas of political lives in modern China, 1840–2026.

**[Explore the live website](https://shawnxx20100217.github.io/power-in-motion/)**

Where did these political lives unfold after birth? The atlas connects 72 profiles and 1,098 sourced events to three descriptive findings. Follow a person, compare places or start with the optional 90-second tour.

[中文首页](https://shawnxx20100217.github.io/power-in-motion/#?lang=zh) · [Across the sample](https://shawnxx20100217.github.io/power-in-motion/#findings/aggregate?lang=en) · [Evidence and method](https://shawnxx20100217.github.io/power-in-motion/#method/sources?lang=en)

## Exploring the atlas

- The illustrated cover, *Beyond birthplace*, leads to a Pacific map linking four events at three locations to their citations. Select **Explore the atlas** to go straight to the workspace. Select **Honolulu** for [both the 1879 and 1894 records](https://shawnxx20100217.github.io/power-in-motion/#atlas?person=p_sun_yat_sen&lang=en&events=p_sun_yat_sen%3Afull%3Ahonolulu-school%7Cp_sun_yat_sen%3Afull%3Axingzhonghui), or a year for an individual event. Try the [1912 inauguration in Nanjing](https://shawnxx20100217.github.io/power-in-motion/#atlas?person=p_sun_yat_sen&lang=en&events=p_sun_yat_sen%3Afull%3Apresident). Search the atlas in either language by name, role or political entity. A full name appears before mentions in other biographies. Press Enter to confirm an exact name or a single matching result.
- Choose [East Asia](https://shawnxx20100217.github.io/power-in-motion/#atlas?lang=en), [World](https://shawnxx20100217.github.io/power-in-motion/#atlas?frame=world&lang=en) or the [schematic view](https://shawnxx20100217.github.io/power-in-motion/#atlas?frame=schematic&lang=en). The place index includes locations outside the current map. Select a place for all its matching records. When several records share a marker, its color represents one category, with priority given to the selected person.
- A period selection shows only dated events whose intervals intersect that period. **Full lives** shows the entire biographies of the associated people. The complete biographical record below the map always retains all recorded years. A filter never substitutes a different person. For instance, Sun Yat-sen died in 1925. Selecting 1937–1945 keeps his record available and shows other people’s locations without drawing a route for him. **All periods** restores his timeline. A missing date or a profile outside the designated group is described separately.
- Filter birthplaces, ancestral origins and upbringing separately. The link below the map opens sourced records outside the place index. When no indexed place matches, the same link appears on the map. For example, all 23 ancestral records can be read without assigning a personal visit.
- Select a destination group, center or period to inspect the exact records contributing to its count. The five periods overlap. Their denominators differ. A separate period-by-tier matrix in Method gives profile coverage.
- Open the [dated comparisons](https://shawnxx20100217.github.io/power-in-motion/#findings/learning-before-center?records=all&lang=en) to inspect a learning record and a later center record together. The 51 pairs belong to 18 people. Each person counts once in this result. The sequence alone cannot establish a causal effect.
- Select the image beside a person’s name or choose **Full record** for the biography and its image credit. Inspect source support, then return to the map or finding. Narrow screens use collapsible controls and a full-width record. The optional tour appears alongside the content being discussed.

## Evidence and scope

This is a curated research sample, not a census or ranking. As of the 5 October 2026 review, the catalog contains 301 source URLs. Of the 1,098 supported events, 1,037 cite one source URL and 61 cite multiple URLs. Multiple links do not automatically establish independent corroboration. There are 35 unresolved original place leads and 71 sourced events without established dates.

### The map and the index

The 1,098 sourced events consist of 523 events linked to an indexed place and 575 outside that index. The index also shows 19 unreviewed leads, separately identified. Use **Sourced events only** to exclude them. All 35 unresolved leads remain in the profiles.

For the two geographic maps an event needs a cited, verified record of personal presence, city-level precision, an explicit city-level map position and a reference point. World shows 411 events at 130 locality references. East Asia shows 376 of those events. The original schematic retains a wider set of associations, including jurisdiction and organization. A place key by itself is insufficient for geographic placement.

The 215 available schematic segments show chronological order between eligible adjacent records. The geographic views retain only segments whose two endpoints qualify and fall within the frame. Same-year ambiguity, overlapping intervals and jurisdiction-only records cannot establish a travel order. Changing a frame or filter never creates a new segment across excluded records. The lines cannot establish a route, travel distance or continuous residence.

### Reading sources

The [passage index](data/source-locators.json) gives bilingual section, date, paragraph or page pointers for 133 events. It is keyed by source ID and event ID. Text fragments and PDF page links depend on the browser and publisher. The original citation stays available. The build checks that each guide corresponds to a supported event and its original URL.

The three findings have 87 distinct contributing events. For 81 of these, the index points into at least one original citation. Six have only a separately labelled related reading because the original could not be confirmed in this pass. For other entries where access to the original website varied, a second reading appears alongside the original guide. The index separates the original passage from each nested `related` guide to the `furtherReading` URL. Related readings do not replace citations or enter the statistics. A passage pointer does not guarantee access to a third-party website. The guide date records a documentation pass, not a new historical data cutoff.

The targeted [evidence review](data/evidence-review.json) records political-entity chronology corrections, a review of the 17 profiles previously marked living, and additional references for nine existing events. It distinguishes review dates, source dates and the dates supported by those sources. It also records partial source support and retrieval limitations. This update does **not** claim a fresh independent verification of all 1,098 events. Each person's status remains bounded by its own evidence date.

The project used AI-assisted research compilation, translation, programming and source checks. It is not an independently peer-reviewed dataset. The Method page states source limitations, selection bias, the research motivation and unresolved questions. Linked texts and documents remain with their original publishers. This repository stores concise event summaries and source references.

## Structure

- `index.html`: generated GitHub Pages entry point. Edit the source files below, then rebuild.
- `assets/`: local relief images, cover and chapter illustrations, [profile images and their credits](assets/portraits/README.md) and [OFL fonts](assets/fonts/README.md).
- `src/index.template.html`: page structure and build placeholders.
- `src/styles.css`: responsive layout, bilingual typography and visual styling.
- `src/atlas.js`: filters, geographic and schematic views, place records and biographies.
- `src/opening-map.svg` and `src/reference-maps.svg`: locally bundled physical map backgrounds.
- `src/portraits.json` lists local images, source revisions, credits, rights and checksums by person ID. The build checks each name, file and caption separately from the research data.
- `src/place-display.json`: short map labels, bilingual names and historical notes.
- `src/inclusion-zh.json` holds Chinese translations of the existing selection rationales in `data/editorial-en.json`, keyed by person ID. The build checks both languages separately from review notes.
- `src/research.js`: Findings, Method, evidence links and guided tour.
- `data/atlas-data.json`: canonical research data and source catalog.
- `data/editorial-en.json`: English editorial copy merged during the build.
- `data/place-references.json`: modern orientation points matched to existing place keys.
- `data/source-locators.json`: bilingual reading aids. Neither this file nor the reference points are inputs to `compute_findings.py`.
- `data/findings.json`: generated counts, denominators, period comparisons and coverage statistics.
- `data/method-content.json`: bilingual method content and tour script.
- `data/research-synthesis.json`: bilingual closing synthesis and links to the existing findings and method, separate from generated statistics.
- `data/review-coverage.json`: profile coverage and unresolved issues.
- `data/evidence-review.json`: targeted correction and reference audit trail.
- `scripts/compute_findings.py`: reproducible research queries.
- `build.py`: recomputes findings, checks their input hash and assembles the static page using Python's standard library.

## Reproduce

From the repository root:

```sh
python3 build.py
python3 -m http.server 8000
```

Open `http://localhost:8000`. No package install, account or API key is required. For offline reading, keep `index.html` alongside the `assets` directory and the `data` directory used by download links. External references still need a connection. To regenerate only the findings, run `python3 scripts/compute_findings.py`.

### Illustrations and profile images

The red paper boat is a visual interpretation of the question of movement. The two cover compositions and the three chapter illustrations were generated with OpenAI’s image model. The illustrated sea, paper chart and objects are fictional. Geography begins with the relief map that follows the cover.

All 72 profiles have a [credited image](assets/portraits/README.md). The atlas distinguishes photographs, painted likenesses, printed reproductions, stills and a memorial bust. For instance, [Lin Zexu](https://shawnxx20100217.github.io/power-in-motion/#atlas?person=p_lin_zexu&lang=en) is represented by a painting, while [Zhao Shangzhi](https://shawnxx20100217.github.io/power-in-motion/#atlas?person=p_zhao_shangzhi&lang=en) has a photograph of a memorial and a separate link to research on a wartime photograph. No historic face was generated for this edition. Images and their credits play no part in computing the findings.

### Optional map regeneration

The normal build uses the checked-in SVGs and WebP images. Map display requires no external tile service. All map backgrounds use simplified modern physical features without political boundaries. The equirectangular projections use standard parallels of 30° for the opening and World maps and 34° for East Asia and its Pearl River Delta inset. Distortion increases toward the poles.

- The points on the opening map and in the interactive atlas come from the [GeoNames geographical database](https://www.geonames.org/export/) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The selected references retain GeoNames IDs. Coordinates were rounded to 0.01° and joined to the atlas’s place keys. A reference can represent a nearby town, a county or a university’s city. Historical names remain attached to the original records.
- The public-domain [Natural Earth physical layers](https://www.naturalearthdata.com/downloads/50m-physical-vectors/) supply the coastlines, rivers and lakes. The inset uses [1:10m land](https://www.naturalearthdata.com/downloads/10m-physical-vectors/10m-land/). Source versions are 4.1.0 for 1:50m land, 5.0.0 for lakes and rivers and 5.1.1 for 1:10m land.
- The relief combines Natural Earth [shaded relief](https://www.naturalearthdata.com/downloads/10m-raster-data/10m-shaded-relief/) and [ocean bottom](https://www.naturalearthdata.com/downloads/10m-raster-data/10m-ocean-bottom/) in the same map frames. It supplies geographic context only. It conveys no historical boundaries or evidence of travel.
- The opening portrait of [Sun Yat-sen in 1911](https://commons.wikimedia.org/wiki/File:Sun_Yat_Sen_portrait.jpg) is credited to K. T. Thompson, Shanghai, via Wikimedia Commons. The credit links to the image record and its public-domain statement.

To regenerate the map artwork, download the named Natural Earth ZIP archives, then run the following from the repository root with the input paths adjusted as needed.

```sh
python3 scripts/opening_map.py ne_50m_land.zip
python3 scripts/reference_maps.py ne_50m_land.zip ne_50m_lakes.zip ne_50m_rivers_lake_centerlines.zip ne_10m_land.zip
python3 build.py
```

If a map frame changes, regenerate its relief after the SVG step. This optional step uses Node.js and `sharp` (tested with 0.35.6) with the unzipped 16,200 × 8,100 Natural Earth grids.

```sh
node scripts/relief.cjs SR_LR.tif OB_LR.tif
```

GitHub Pages serves the `main` branch root. Commit the updated source/data and generated `index.html` together when publishing a change. This repository contains only the public website and its research materials.
