# Florida Orienteering — Website Redesign

COP4813 client project, Group 2. Front-end base build by TeKeyah Bennett.

This version has the page structure, navigation, event template, list/calendar/map views,
Google Sheet event updates, content from the old site (shortened), and an accessibility pass.
Colors and fonts are **placeholders** for the UI/UX design.

## Files

| File | What it is |
|---|---|
| `index.html` | Home page |
| `opportunities.html` | Opportunities to Orienteer: live events (list / calendar / map), permanent and ROYO courses |
| `event.html` | **Event template**: one page shows any event (`event.html?id=...`) |
| `results.html` | Results, rankings, JROTC program |
| `learn.html` | Beginner guide: how it works, course colors, what to bring, safety, resources |
| `about.html` | About the club, fees, membership, leadership (no phone numbers), policies |
| `contact.html` | Email contacts only |
| `js/config.js` | **Settings: paste the Google Sheet link here** |
| `js/events-data.js` | Backup event list + permanent and ROYO course data |
| `js/site.js` | Shared header, menu, footer, Google Sheet loader |
| `js/opportunities.js` | List / calendar / map logic |
| `js/event-detail.js` | Fills in the event template |
| `css/style.css` | All styling. Colors and fonts are at the top in `:root` |
| `google-sheet/` | Sheet template (CSV) + step-by-step setup guide for the client |
| `images/` | Put the logo here as `flo-logo.png` |

## How events get updated

**Recommended: Google Sheet.** Follow `google-sheet/SETUP-GOOGLE-SHEET.md`. After a 5-minute
setup, volunteers add or edit events in a spreadsheet and the site updates by itself:
the list, calendar, map pins and event pages. No code. A `DEFAULTS` row holds info
that's the same at every event (e.g. usual price), so it's typed once.

**Without a sheet:** edit the `EVENTS` list in `js/events-data.js` (also used as a backup if the
sheet can't be reached).

Past events drop off automatically.

## What was tested

- Every page at desktop (1280px) and phone (390px) width
- Automated accessibility audit (axe-core, WCAG 2.1 A/AA + best practices): **0 issues** on all pages
- Keyboard: skip link, menu, arrow keys on the List/Calendar/Map tabs, visible focus outline
- Google Sheet loading, including Google's M/D/YYYY date format, auto-generated event IDs,
  the DEFAULTS row, and fallback to the backup list
- Map: event pins, anytime-course layer toggle, series filter

## Open items for the team

| Item | Who |
|---|---|
| Final colors, fonts, logo (`css/style.css` `:root`, `images/flo-logo.png`) | Jean (UI/UX) |
| How results automation works before changing Results | Blaik, via Aidan |
| Link to Dan Ingraham's public male/female rankings spreadsheet | Aidan |
| Event addresses, prices, start windows, parking (shown as "To be announced") | Aidan / client |
| Confirm event fees and membership dues (copied from old site, may be outdated) | Aidan / client |
| Which general email to use: info@ or coordinator@ (old site lists both) | Aidan / client |
| Remove hotline numbers too? Old site shows (407) 672-7070 and (810) FLO-SOAR. Left off for now | Aidan / client |
| Who owns the Google Sheet and the published link | Client |
| Manual screen-reader testing (NVDA/VoiceOver) | Imran |

## Notes

- **No phone numbers** anywhere. The old contact page listed personal numbers for 8 officers and
  board members; the new About page lists names and roles only.
- Map pins are **city-level approximations**; add exact `latitude`/`longitude` per event.
- JROTC ranking links are the "current" ones from the old JROTC page; update each school year.
- Some pages still link to old-site pages for long documents (PDFs, policies, archives,
  Little Troll) so nothing is lost.
- Map uses Leaflet + OpenStreetMap (free, no API key, needs internet).
- Works on GitHub Pages as-is. Opening `index.html` straight from your computer also works, but
  test the Google Sheet on the hosted site (e.g. GitHub Pages); some browsers block it from a local file.
