# Portfolio design: "Dial-up BBS"

The approved design for this site. A dark, retro-2000 terminal / bulletin-board look, kept modern and minimal.
The home page is deliberately almost empty. The inner pages carry a little more detail but stay clean: no clutter.

Live design canvas (owner-only link): https://claude.ai/artifact/TA8PtknVjCA5c3kz3coeKS (row "Final: Dial-up BBS")

## Files

`pages/` holds the source of each designed page. They are design-tool files, not plain HTML:

- `{{accent}}` and other `{{...}}` holes are template values. The accent is `#ff6ad5`.
- `<x-dc>`, `<helmet>`, `<sc-for>`, `<sc-if>` and the `<script type="text/x-dc">` block are design-tool markup. Rebuild them as Astro components. Don't copy them as-is.
- Links point to other design files (`BbsProjects.dc.html` etc.). Map them to real routes (table below).
- Copy the inline styles faithfully: they are the spec for spacing, sizes and colours.

| Design file | Route | Notes |
|---|---|---|
| `pages/home.html` | `/` | Name, one line, 3-item menu, blinking cursor. Keep it this minimal. |
| `pages/projects.html` | `/projects` | List of projects, newest first. |
| `pages/playground.html` | `/playground` | Card grid with a type filter (all / games / tools / toys). |
| `pages/toy.html` | `/playground/[slug]` | One playground item running on the page. |
| `pages/contact.html` | `/contact` | Status, contact links, message form. |

There is no notes/blog page in this design.

## Tokens

| Token | Value | Use |
|---|---|---|
| background | `#0c0d14` | page |
| surface | `#12141f` | toy frame inside |
| hover | `#141724` / `#1a1d2b` | card / row hover |
| text | `#d7dae0` | body |
| text-strong | `#fff` | headings |
| text-dim | `#8a91a8` | secondary |
| text-faint | `#5a6178` | meta, dates, footer |
| border | `#3b4256` (inputs, tags, frames), `#2a2f40` (dashed dividers, cards), `#1f2333` (header rule) | |
| accent | `#ff6ad5` (pink) | hotkeys `[P]`, project names, h1 text-shadow. Alternates: `#5ce1e6`, `#7cf29a`, `#ffd166` |
| type colours | game `#ff6ad5`, tool `#5ce1e6`, toy `#ffd166` | playground labels |
| status | live `#7cf29a`, in progress `#ffd166` | |
| link | `#5ce1e6` | external links (source ↗) |

Fonts (Google Fonts): **VT323** for big display headings and the name in the header; **JetBrains Mono** (400, 700) for everything else. Body is 16px/1.6.

## Shared layout (inner pages)

- Header: 880px max width, the name on the left in VT323 26px (links home). On the right, the menu `[P] projects  [G] playground  [C] contact`, where the letter is in the accent colour and the current page is white with `aria-current="page"`. A 1px `#1f2333` rule sits underneath.
- Page top: a dim shell prompt line, e.g. `guest@[yourname]:~/projects$ ls -t`, with the path in the accent colour. Then an 80px VT323 lowercase h1 with `text-shadow: 3px 3px 0 accent`, then one dim line of intro.
- Footer: centred `NO CARRIER`, 13px, faint.
- Content max width 880px (home: 720px). Must work at phone width: menus wrap, grids collapse.
- Touch targets are at least 44px. Respect `prefers-reduced-motion` (the cursor blink stops).
- Nice to have: the hotkeys actually work (P / G / C, B for back, Q for home). Ignore keypresses while focus is in an input.

## Pages

**Home:** name in VT323 (clamp 64 to 120px), "backend developer. portfolio + playground.", a vertical menu (projects, playground, contact; hover inverts to light background), then `select >` with a blinking block cursor. Nothing else.

**Projects:** each entry has a name (accent, bold, trailing `/`), year and status on the right, a two-sentence description (max ~64ch), tech tags (1px bordered chips) and links on the right (source ↗ / live ↗ / write-up ↗, only those that exist). Dashed dividers between entries. The data should come from a content collection.

**Playground:** filter buttons (all / games / tools / toys; the active one is inverted, with `aria-pressed`), then a grid of cards (`minmax(250px, 1fr)`), each with `[type]` in its type colour, the month added, the name, one line, and `run ▶` in the accent colour. The whole card links to the item. Items come from a content collection, so adding a new toy means adding one entry plus its component.

**Playground item:** `[B] back to playground`, a VT323 title with type and date on the right, then a 3px double-bordered frame whose title bar reads `┤ name ├` with restart and fullscreen buttons. Inside is a 16:10 area where the toy's own code mounts (an Astro island or plain script). Below it: "about" (2/3 width) and "controls" (key list in yellow, plus a source ↗ link). At the bottom, a "next: [name] →" link.

**Contact:** an `● [open to …]` status in green, then two columns. "reach me" has rows for email / github / linkedin: the label in the accent colour, 80px wide, then the value. "or leave a message" is a form with the labels `name >`, `email >`, `message >`, bottom-border-only inputs, and a light `[ send ]` button. The form needs a backend or a form service. Choose one, or fall back to mailto.

## Copy

All text in `[BRACKETS]` is a placeholder for the owner to fill in (name, email, projects, toys, dates). Don't invent content for them. Keep the lowercase, terse terminal voice.
