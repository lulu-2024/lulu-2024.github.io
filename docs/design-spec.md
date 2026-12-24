# Design Specification

## Design Philosophy
Dark, neon-accented portfolio, styled after the friend's site linked in CLAUDE.md.
All tokens live in `:root` at the top of `css/style.css`; change colors there.

## Color Palette

| Token | Value | Usage |
|-------|-------|-------|
| `--bg` | `#0b0c10` | Page background |
| `--bg-hero`, `--bg-panel` | `#000000` | Hero, content boxes |
| `--bg-chip` | `#00001f` | Tech stack chips, filters, tags |
| `--bg-card` | `#17141d` | Project card frame |
| `--teal` | `#008080` | Box and chip borders |
| `--highlight` | `#7fffd4` | Key words (`.hl`), icons, hover |
| `--cyan` | `#00ffff` | Navigation hover / active |
| `--grad-name` | `#7f53ac` to `#647dee` | Hero name, logo |
| `--grad-heading` | `#e04bad` to `#7a2be0` | Section titles |
| `--grad-button` | `#2f8fb5` to `#516acc` | Buttons |

## Typography
Poppins for everything; Montserrat for buttons and project card text.

## Components
- **Panel** (`.panel`): black box, 2px teal border, 20px radius
- **Skill chip** (`.skill-chip`): logo from `images/skills/` (Devicon, MIT) + name
- **Project card**: tall portrait card in one overlapping row (hover brings a card to the front; scrolls sideways when full); screenshot background under a 77% black layer
- **Contact**: vertical gradient, near-black to purple

## Breakpoints
- 960px: tighter navigation text
- 639px: hamburger menu, smaller type and chips
