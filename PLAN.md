# For Mister Frank — Project Plan & Progress Tracker

## Overview
A corporate research publication landing page featuring two helium industry articles.
Deployed as a static site via GitHub → Vercel.

---

## Design System
| Element | Value |
|---|---|
| **Site Name** | For Mister Frank |
| **Theme** | Midnight Plum & Silver |
| **Background** | `#0D0B12` (very dark purple-black) |
| **Primary Accent** | `#C8C8D4` (silver/platinum) |
| **Secondary Accent** | `#6B4F8A` (soft plum) |
| **Text** | `#F0EFF5` (crisp white) |
| **Headings Font** | Cormorant Garamond (Google Fonts) |
| **Body Font** | Inter (Google Fonts) |

---

## Todo List

### Phase 1 — Foundation
- [x] Set up Python virtual environment (.venv)
- [x] Read and understand both markdown articles
- [x] Create `index.html` — full site structure
- [x] Create `style.css` — Midnight Plum & Silver design system
- [x] Create `main.js` — tab switching & interactions

### Phase 2 — Content
- [x] Embed Article 1: "Helium Business Booms Amidst Supply Shock"
- [x] Embed Article 2: "Helium Crisis Impacts AI Infrastructure"
- [x] Add PDF download button for Article 1
- [x] Add PDF download button for Article 2

### Phase 3 — Polish
- [x] Verify responsive layout (mobile + desktop)
- [x] Test tab switching animations
- [x] Test both PDF download links
- [x] Cross-browser check

### Phase 4 — Deployment
- [x] Create `.gitignore` (exclude `.venv`)
- [ ] Initialize Git repository
- [ ] Push to GitHub
- [ ] Import to Vercel & confirm live URL

---

## File Structure
```
e:\0VibeCoding\pro-h\
├── index.html
├── style.css
├── main.js
├── PLAN.md
├── .gitignore
├── Helium Business Booms Amidst Supply Shock.pdf
├── Helium Crisis Impacts AI Infrastructure.pdf
└── .venv\ (git ignored)
```
