# QWATT design direction: Quantum Dawn, Harmonic Energy

Status: preview branch `claude/harmonic-energy`, 19 Dec 2026. Not in production.

## Idea

QWATT should read as an energy infrastructure project that uses a public ledger, not the other way round.
The brand layer ("Quantum Dawn") tells one story: light becomes electricity, electricity becomes a
measurement, a measurement becomes a record anyone can check. The product layer ("Precision") is plain,
exact and quiet: hairlines, numbers, monospaced metadata.

## Colour

All colours are CSS variables at the top of `assets/site.css`. No page defines its own palette.

| Name | Dark | Light | Use |
|---|---|---|---|
| Cosmic Black / Warm White | `#09090D` | `#F4F1EA` | page background (`--bg`) |
| Graphite | `#17141E` | `#EBE7DD` | rare surfaces (`--panel`) |
| Warm White / Cosmic Black | `#F4F1EA` | `#09090D` | text (`--ink`) |
| Solar Gold | `#D6B46A` | `#7A5C12` | emphasis, links, PLANNED (`--accent`) |
| Quantum Violet | `#8F6FE0` | `#6A45BD` | the W mark and one line in nine of the field |
| Green | `#4FBF8A` | `#127035` | only for done / live on testnet |
| Red | `#EF6B6B` | `#B42318` | only for refused |

## Type

Space Grotesk for headings and text, IBM Plex Mono for labels, dates, hashes and links to evidence.
Headings are large, left-aligned, weight 400, tight tracking. The second line of a headline may be gold.
No italics, no all-caps headlines. Uppercase is kept for short status labels only.

## The Harmonic Field

`assets/harmonic-field.js` is the signature drawing: 60 fine lines on a canvas that hold five shapes and
move between them: sunlight (arcs), wave, toroidal field, sampled bars, written rows. It is an
illustration and is labelled as one; it never draws measured data.

- Home page: one sticky canvas follows chapters I and II and changes shape with the scroll.
- Any page: `<canvas data-harmonic="T">` mounts a still or moving field with one shape.
- Reduced motion: no opening animation and no drift; one still frame per position. A pause button is on the hero.

## Components

- **Ledger** (`.q-cards` / `.q-card`): what used to be a grid of cards with clipped corners is a numbered list
  with hairline dividers. Every page that used cards gets the ledger from the shared stylesheet.
- **Status labels** (`.q-chip`): text with a 5 px square. Filled green = done / testnet, filled neutral =
  prototype, outlined gold = planned, red = refused. No pills.
- **Evidence links** (`.q-ev`): monospaced, underlined, no boxes.
- **Buttons**: square; one gold primary per view.

## Home page

I Origin (hero) · II Transformation (five steps, field follows) · III The trust layer (what is recorded,
what anyone can redo, what it does not prove) · IV Engineering evidence (ledger) · V Verification (a real
QWATT record first, network state second, four tools) · VI What comes next.

## Menu

Technology · Verification · Engineering · About. Same pages as before, regrouped.

## Not done in this pass

- Outdated wording on inner pages ("in preparation (week 2)", Instaward #2 shown as planned, old setup
  dates) and one shared source for status words. The audit list is in the pull request.
- English meta descriptions and hreflang.
- The Harmonic Field on inner page headers.
- Real devices, Safari and Firefox.
