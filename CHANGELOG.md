# CHANGELOG

Format: SemVer (MAJOR.MINOR.PATCH).

## 3.9.1 — 2026-12-27

- Siguranță: aviație, ridicare și salvare nu mai apar „În general sigur”; 18 intrări cu risc și notă
- fff-kit 1.8.5: bara de zoom nu mai acoperă controale; anularea importului și sincronizarea nu mai pierd date.

## 3.9.0 — 2026-12-26

- Actualizare automată v2: bara „Este disponibilă o versiune nouă” apare în cele 8 limbi ale interfeței, versiunea nouă se caută la deschidere și la revenirea în filă, iar orice republicare a paginii (nu doar schimbarea numărului de versiune) e detectată; pagina se reîncarcă doar după „Actualizează”.

## 3.8.5 — 2026-12-13

- Reparat: tools/build.py reproduce din nou pagina comisă (verificarea din pages.yml pica, deci site-ul nu se mai publica).
- CI: acțiunile din pages.yml sunt fixate pe SHA.
- SEO: descriere în română (110–160 de caractere), adresă canonică, Open Graph și Twitter, JSON-LD, robots.txt și sitemap.xml (copiate și în artefactul Pages).

## 3.8.4 — 2026-11-30

fff-kit 1.8.2 + fff-texturi 1.2.0: bara de distribuire strânsă implicit pe orice ecran; «Buy Me a Coffee» apare după câteva minute de utilizare activă, fără să acopere alte elemente; contrast garantat (WCAG) pentru textul de pe texturile fractale.

## 3.8.3 — 2026-11-20

- fff-kit 1.8.1: când `localStorage`/`sessionStorage` aruncă sau lipsesc (cookie-uri și date de site blocate, WebView fără stocare, `<iframe sandbox>`), kitul pune în loc o stocare în memorie, iar pagina pornește în loc să se oprească; datele nu se păstrează după închiderea paginii
- fff-kit 1.8.1: ghidajul care mărește controalele mici la 44 px măsoară acum și lățimea corpului paginii și a părintelui, deci un rând de butoane nu mai poate ieși din ecran (grupul rămâne neatins când mărirea l-ar depăși)

## 3.8.2 — 2026-11-18

- Safety ratings of the full list: 141 entries that contradicted the app’s own “Avoid” rules, or the rating of their sibling entries, were raised (never lowered). 35 are now “not recommended” (112 → 147: brake drums and a lift’s brakes, cookware and food-preparation tools, dryers, burners and stoves, candle holders, hospital and orthopaedic equipment, aquariums, a live electrical panel, a steering wheel) and 106 “with care” (245 → 351: other brake parts, cooking and heating appliances, baby and playground gear, wiring and generators, screens and CD cases, pet gear, and floors, soles and grips that turn slippery). Each has a note: the existing warnings are reused and three short new ones (live electrics, slippery film, things children touch) are translated in all 8 languages.
- Fixed: the English title of entry #1992 carried a 440-character legal paragraph pasted from the source page.
- README ×8: the claim that the texts of the uses exist only in Romanian and English (or in a few languages) was out of date — all 8 languages have all 2018 entries since 3.8.0; the numbers now match the data (157 scene variants, 147 / 351 risk levels); the risk-rating limits are stated; the Develop section lists the kit sync and the tests.
- New test `tests/data.test.mjs` (100 checks): counts, parity of the 8 languages (lengths, empty texts, Romanian letters outside `ro`, scraped residue, UI keys and placeholders), risk floor for the 141 entries, scenes, README numbers against the data, hostile input (corrupt favourites, markup in search).
- Unverified: the new ratings are rules plus manual review, not tests by a safety professional; the other 1520 entries are not guaranteed safe. The translations of the new notes are AI-assisted and not reviewed by native speakers.

## 3.8.1 — 2026-11-17

- Older-browser compatibility (Chrome/Edge 55+, Firefox 52+, Safari 10.1+/iOS 10.3+): kit 1.8.0 brings the compatibility layer (fallbacks for APIs missing in old engines), and JavaScript syntax newer than ES2017 was replaced with equivalent forms where it existed; newer regular expressions and `import()` go through fallbacks. No functional changes intended. Verified with an ES2017 parser and in a simulated old engine, not on real devices.

## 3.8.0 — 2026-11-15

- Hungarian: all 2018 list entries, the 147 guide entries, the product range, “what to avoid” and the web notes are now translated into Hungarian (AI-assisted, not reviewed by native speakers). All 8 languages now have full content; no English fallback remains.

## 3.7.0 — 2026-11-15

- German: all 2018 list entries, the 147 guide entries, the product range, “what to avoid” and the web notes are now translated into German (AI-assisted, not reviewed by native speakers). One language remains (hu).

## 3.6.0 — 2026-11-15

- Portuguese: all 2018 list entries, the 147 guide entries, the product range, “what to avoid” and the web notes are now translated into Portuguese (AI-assisted, not reviewed by native speakers). Two languages remain (de, hu).

## 3.5.0 — 2026-11-15

- Spanish: all 2018 list entries, the 147 guide entries, the product range, “what to avoid” and the web notes are now translated into Spanish (AI-assisted, not reviewed by native speakers). Three languages remain (pt, de, hu).

## 3.4.0 — 2026-11-15

- Italian: all 2018 list entries, the 147 guide entries, the product range, “what to avoid” and the web notes are now translated into Italian (AI-assisted, not reviewed by native speakers). Four languages remain (es, pt, de, hu).

## 3.3.0 — 2026-11-15

- French: all 2018 list entries, the 147 guide entries, the product range, “what to avoid” and the web notes are now translated into French (AI-assisted, not reviewed by native speakers). The other five languages follow, one release each.

## 3.2.1 — 2026-11-15

- New: hyper-detailed fractal textures (fff-texturi 1.1.2) — the background and large surfaces (cards, panels, headers, buttons; tabs and dialogs that are hidden at load, once they open) get a locally generated material (WebGL2, no network, no images) that tiles seamlessly; the app keeps its own colours. Turn it off in the "Transparency" dialog or with `?notex=1`.

## 3.2.0 — 2026-11-14

- New: the whole interface in 8 languages (English, Română, Français, Italiano, Español, Português, Deutsch, Magyar): tabs, filters, categories, sections, risk levels, safety notes, help texts, sources. Language is picked from the browser or from the selector in the header and remembered.
- The texts of the uses (147 guide entries, 2018 list entries, product range, “what to avoid”) now exist in Romanian and English; the other six languages show them in English for now.
- Installable and offline: web manifest, service worker (stale-while-revalidate) and icons; strict Content-Security-Policy (no network requests) generated by `tools/build.py`, which also writes `app.json`.
- Phone header: language selector and a compact animations toggle; shorter tab labels so six tabs fit in every language.
- New screenshots (English) plus German, Spanish and Hungarian interface shots; READMEs updated in all 8 languages.

## 3.1.0 — 2026-11-14

- New: 25 extra uses, myths and warnings from recent web articles (section 🌐 “Din alte surse web” in the full list), paraphrased and risk-marked.
- Sources tab extended with 8 new references.

## 3.0.0 — 2026-11-14

- New: **Full list** tab with all 1993 uses from the official “2000+ uses” PDF, translated into Romanian, each with its own animation (131 scene variants chosen automatically), six official sections, function filters, search, infinite scroll and a detail sheet with prev/next navigation.
- 112 uses marked “not recommended” (brakes, seat belts, food contact, skin and animals, medical devices, vinyl records) and 245 marked “use caution”, with explanations.
- The old text-only “extended index” was removed (replaced by the full list).

## 2.0.0 — 2026-11-14

- 147 hand-written animated cards, 14 categories; responsive layout for phone, tablet and desktop (bottom tab bar, bottom-sheet details, two-column details on desktop).

## 1.0.0 — 2026-11-14

- First release: single-file offline app on WD-40 uses with animated illustrations.
