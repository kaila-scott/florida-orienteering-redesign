/* =====================================================================
   FLORIDA ORIENTEERING — SITE SETTINGS
   ---------------------------------------------------------------------
   EVENTS_SHEET_CSV_URL
   Paste the "Publish to web" CSV link of the events Google Sheet here.
   (Google Sheets → File → Share → Publish to web → choose the sheet →
    Comma-separated values (.csv) → Publish → copy the link.)

   Once this is set, volunteers update events by editing the Google
   Sheet — no code changes needed. Changes show on the site within
   about 5 minutes (Google's publishing delay).

   If this is left empty, or the sheet can't be reached, the site uses
   the backup events in js/events-data.js instead.
   ===================================================================== */
const SITE_CONFIG = {
  EVENTS_SHEET_CSV_URL: "",

  /* Main contact email shown in the footer */
  CONTACT_EMAIL: "info@floridaorienteering.org"
};
