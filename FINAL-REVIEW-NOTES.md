# Group 2 final review – December 6, 2026

This package preserves TeKeyah Bennett’s supplied front-end website and adds narrow accessibility corrections. It is **not** a client-approved or fully audited production website.

## Files updated
- `js/site.js`: adds event-specific accessible labels to event-card “Event details” links (ACC-01).
- `opportunities.html`: adds a polite live-results status message and explicit Previous/Next month button labels (ACC-02, ACC-04).
- `js/opportunities.js`: updates the filter result count and makes event map popup detail links event-specific (ACC-01, ACC-02).
- The other HTML, CSS, JS and CSV files are preserved from TeKeyah’s supplied draft.

## Known outstanding items / handoff
- `images/flo-logo.png` was **not provided** with the upload. The existing script falls back to a text “LOGO” placeholder. Obtain the approved club logo from Jean/the client before a public production launch.
- `js/config.js` has an empty Google Sheet URL, so the static backup events are used. Do not claim the spreadsheet is live or client-maintained.
- Individual rankings remain “Coming soon” pending a verified spreadsheet link; existing results automation has not been replaced or validated.
- Several event addresses, staging points, costs, and parking details are not yet confirmed; map pins in the data are approximations.
- Membership pricing and contact details await client confirmation.
- Figma phone layout and the deployed website require separate review. NVDA testing was carried out by Imran on an earlier local version; these revisions have **not** been NVDA re-tested.
- The `ROYO` link in `opportunities.html` is populated dynamically by `opportunities.js` from `ROYO_PAGE`, so its literal `href="#"` in the HTML is only a pre-script placeholder.
- The responsive menu, event views, and map should be retested in a browser once published.

## Local test checklist
1. Serve project directory using VS Code Live Server or `python -m http.server 8000`.
2. Open `index.html` and use each navigation link, including at a 390px viewport.
3. Open `opportunities.html`, switch List/Calendar/Map views, use the series filter, and verify the result count announces via assistive tech.
4. Test month buttons, keyboard navigation, map markers, and event detail links.
5. Check `event.html?id=2027-01-09-lake-louisa` and verify missing information is transparently labeled.
6. Review the browser console for errors and verify the final deployment URL.

## Release note
Avoid publishing as an official replacement for the organization's existing website until the client confirms content, branding, and preservation of existing results automation.
