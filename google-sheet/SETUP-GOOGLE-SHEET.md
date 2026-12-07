# Updating events with a Google Sheet

Once this is set up, anyone with edit access to the Google Sheet can add or change events.
No code or file uploads needed. The website reads the sheet every time a page loads.

## One-time setup (about 5 minutes)

1. Go to Google Sheets and create a new blank spreadsheet. Name it "FLO Events".
2. **File → Import → Upload** and choose `events-sheet-template.csv` from this folder.
   Pick **Replace current sheet**, then **Import data**.
   The sheet now holds all current events.
3. **File → Share → Publish to web.**
   - Under *Link*, choose the events sheet (not "Entire document").
   - Choose **Comma-separated values (.csv)**.
   - Click **Publish** and copy the link.
4. Open `js/config.js` and paste the link between the quotes:
   ```js
   EVENTS_SHEET_CSV_URL: "https://docs.google.com/spreadsheets/d/e/.../pub?gid=0&single=true&output=csv",
   ```
5. Upload `js/config.js` to the website. Done.

To let volunteers edit, use the normal **Share** button and give them *Editor* access.
Publishing makes the sheet *readable* by the website; it does not let the public edit it.

## Adding an event

Add a new row. Only **date** and **name** are required. Everything else can be filled in later.
Blank cells show as "To be announced" on the website.

| Column | What to put | Example |
|---|---|---|
| id | Leave blank (one is made automatically), or a short unique name | |
| date | Event date | 3/20/2027 |
| end_date | Only for multi-day events | 3/21/2027 |
| series | FLO, SOAR, or another club code | FLO |
| name | Event name shown on the site | Moss Park |
| park / city | Park name and city | Moss Park / Orlando |
| address | Full street address (gets a Google Maps link) | |
| staging | Where to check in | Pavilion 3 |
| what3words | The three words | inflame.riches.lanky |
| latitude / longitude | For the map pin (right-click a spot in Google Maps to copy these) | 28.38 / -81.19 |
| start_window | | 9:00 AM – 11:00 AM |
| courses_close | | 1:00 PM |
| price | | $12 members / $15 non-members |
| parking | Shown as a highlighted notice | Park does not take cash. Buy your pass online ahead of time. |
| access | Special park access rules | |
| what_to_bring | | |
| notes | Anything else | |
| tags | Short labels, separated by semicolons | New map!; NNOC Qualifier |
| reg1_label / reg1_url | First registration button (up to 4: reg2…, reg3…, reg4…) | Pre-register / https://… |
| external_page | For SOAR or other clubs' events: link to their event page | |

## The DEFAULTS row

Anything typed in the row whose id is `DEFAULTS` is used for **every** event that leaves that
cell blank. For example, put the usual price or start window there once, instead of in every row.

## Good to know

- Changes appear on the website within about **5 minutes** (Google's publishing delay).
- Past events disappear from the website automatically. You can leave old rows or delete them.
- Don't rename the column headers in the first row; the website uses them to find each field.
- If the sheet can't be reached, the website falls back to the backup events in `js/events-data.js`.
