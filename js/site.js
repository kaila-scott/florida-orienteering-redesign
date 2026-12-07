/* =====================================================================
   FLORIDA ORIENTEERING — SHARED SITE SCRIPT
   Builds the header, navigation and footer on every page, and holds
   helper functions used by the event pages.
   To change the menu, edit NAV_LINKS below (one place for the whole site).
   ===================================================================== */

const NAV_LINKS = [
  { href: "index.html", label: "Home" },
  { href: "opportunities.html", label: "Opportunities to Orienteer" },
  { href: "results.html", label: "Results & Rankings" },
  { href: "learn.html", label: "Learn" },
  { href: "about.html", label: "About FLO" },
  { href: "contact.html", label: "Contact" }
];

/* Old site base, used for links to pages that haven't been moved yet */
const OLD_SITE = "https://floridaorienteering.org/";

/* ---------- Header & footer ---------- */
function buildHeader() {
  const slot = document.getElementById("site-header");
  if (!slot) return;
  const current = location.pathname.split("/").pop() || "index.html";
  const links = NAV_LINKS.map(l => {
    const active = (l.href === current || (current === "event.html" && l.href === "opportunities.html"))
      ? ' aria-current="page"' : "";
    return `<li><a href="${l.href}"${active}>${l.label}</a></li>`;
  }).join("");

  slot.outerHTML = `
  <a class="skip-link" href="#main">Skip to main content</a>
  <header class="site-header">
    <div class="container header-inner">
      <a class="brand" href="index.html">
        <img src="images/flo-logo.png" alt="" onerror="this.outerHTML='<span class=&quot;brand-logo-placeholder&quot; aria-hidden=&quot;true&quot;>LOGO</span>'">
        <span class="brand-name">Florida Orienteering<small>Map &amp; Compass Navigation · Est. 1991</small></span>
      </a>
      <button class="nav-toggle" aria-expanded="false" aria-controls="main-nav">☰ Menu</button>
      <nav class="main-nav" id="main-nav" aria-label="Main">
        <ul>${links}</ul>
      </nav>
    </div>
  </header>`;

  const toggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("main-nav");
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
  });
}

function buildFooter() {
  const slot = document.getElementById("site-footer");
  if (!slot) return;
  const year = new Date().getFullYear();
  slot.outerHTML = `
  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div>
          <h2>Florida Orienteering</h2>
          <p>Map &amp; compass navigation events across Florida since 1991.</p>
        </div>
        <div>
          <h2>Quick links</h2>
          <ul>
            <li><a href="opportunities.html">Upcoming events</a></li>
            <li><a href="results.html">Results &amp; rankings</a></li>
            <li><a href="about.html#membership">Membership</a></li>
          </ul>
        </div>
        <div>
          <h2>Contact</h2>
          <ul>
            <li><a href="mailto:${SITE_CONFIG.CONTACT_EMAIL}">${SITE_CONFIG.CONTACT_EMAIL}</a></li>
            <li><a href="contact.html">All contact options</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">© ${year} Florida Orienteering</div>
    </div>
  </footer>`;
}

/* ---------- Event helpers ---------- */

/* Parse a date as a local date (avoids timezone shifting).
   Accepts "YYYY-MM-DD" and "M/D/YYYY" (how Google Sheets exports dates). */
function parseDate(str) {
  str = String(str || "").trim();
  let m = str.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
  if (m) return new Date(+m[1], +m[2] - 1, +m[3]);
  m = str.match(/^(\d{1,2})\/(\d{1,2})\/(\d{2,4})/);
  if (m) return new Date(m[3].length === 2 ? 2000 + +m[3] : +m[3], +m[1] - 1, +m[2]);
  return new Date(NaN);
}

function formatDate(ev) {
  const opts = { weekday: "short", month: "short", day: "numeric", year: "numeric" };
  const start = parseDate(ev.date).toLocaleDateString("en-US", opts);
  if (!ev.endDate) return start;
  const end = parseDate(ev.endDate).toLocaleDateString("en-US", opts);
  return `${start} – ${end}`;
}

/* Combine an event with the defaults (event values win) */
function withDefaults(ev, defaults) {
  const merged = { ...(defaults || EVENT_DEFAULTS) };
  for (const [k, v] of Object.entries(ev)) {
    if (v !== "" && v !== undefined && v !== null) merged[k] = v;
  }
  return merged;
}

/* ---------- Google Sheet support ---------- */

/* Minimal CSV parser (handles quoted fields, commas and line breaks in quotes) */
function parseCSV(text) {
  const rows = []; let row = [], field = "", inQuotes = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (inQuotes) {
      if (c === '"' && text[i + 1] === '"') { field += '"'; i++; }
      else if (c === '"') inQuotes = false;
      else field += c;
    } else if (c === '"') inQuotes = true;
    else if (c === ",") { row.push(field); field = ""; }
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(field); rows.push(row); row = []; field = "";
    } else field += c;
  }
  if (field !== "" || row.length) { row.push(field); rows.push(row); }
  return rows.filter(r => r.some(cell => cell.trim() !== ""));
}

function slugify(s) {
  return String(s).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

/* Turn one spreadsheet row (object keyed by column header) into an event */
function rowToEvent(r) {
  const get = k => (r[k] || "").trim();
  const registration = [];
  for (let i = 1; i <= 4; i++) {
    const url = get(`reg${i}_url`);
    if (url) registration.push({ label: get(`reg${i}_label`) || "Register", url });
  }
  const d = parseDate(get("date"));
  const isoDate = isNaN(d) ? "" :
    `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const end = get("end_date") ? parseDate(get("end_date")) : null;
  const isoEnd = end && !isNaN(end) ?
    `${end.getFullYear()}-${String(end.getMonth() + 1).padStart(2, "0")}-${String(end.getDate()).padStart(2, "0")}` : "";
  const ev = {
    id: get("id") || slugify(`${isoDate}-${get("name")}`),
    date: isoDate,
    endDate: isoEnd,
    series: get("series") || "FLO",
    name: get("name"),
    park: get("park"),
    city: get("city"),
    address: get("address"),
    staging: get("staging"),
    what3words: get("what3words"),
    lat: parseFloat(get("latitude")) || null,
    lng: parseFloat(get("longitude")) || null,
    startWindow: get("start_window"),
    coursesClose: get("courses_close"),
    price: get("price"),
    parking: get("parking"),
    access: get("access"),
    whatToBring: get("what_to_bring"),
    notes: get("notes"),
    tags: get("tags") ? get("tags").split(";").map(t => t.trim()).filter(Boolean) : [],
    registration,
    externalPage: get("external_page")
  };
  // what3words: allow just "word.word.word"
  if (ev.what3words && !/^https?:/i.test(ev.what3words)) {
    ev.what3words = "https://what3words.com/" + ev.what3words.replace(/^\/+/, "");
  }
  return ev;
}

async function loadFromSheet(url) {
  const res = await fetch(url, { cache: "no-store" });
  if (!res.ok) throw new Error("Sheet request failed: " + res.status);
  const rows = parseCSV(await res.text());
  const headers = rows.shift().map(h => h.trim().toLowerCase().replace(/\s+/g, "_"));
  if (!headers.includes("date") || !headers.includes("name")) {
    throw new Error("Sheet is missing the 'date' or 'name' column");
  }
  const objects = rows.map(r => Object.fromEntries(headers.map((h, i) => [h, r[i] || ""])));

  // A row whose id is DEFAULTS sets values used by every event
  const defaultsRow = objects.find(o => (o.id || "").trim().toUpperCase() === "DEFAULTS");
  let defaults = { ...EVENT_DEFAULTS };
  if (defaultsRow) {
    const d = rowToEvent(defaultsRow);
    for (const k of ["price", "startWindow", "coursesClose", "parking", "access", "whatToBring", "notes"]) {
      if (d[k]) defaults[k] = d[k];
    }
  }
  const events = objects
    .filter(o => o !== defaultsRow)
    .map(rowToEvent)
    .filter(ev => ev.date && ev.name);
  return { events, defaults };
}

/* Loads events once per page: Google Sheet if configured, otherwise
   (or if the sheet fails) the backup list in js/events-data.js */
let _eventsPromise = null;
function loadEvents() {
  if (_eventsPromise) return _eventsPromise;
  const url = (typeof SITE_CONFIG !== "undefined" && SITE_CONFIG.EVENTS_SHEET_CSV_URL) || "";
  const backup = () => ({ events: EVENTS, defaults: EVENT_DEFAULTS, source: "backup" });
  _eventsPromise = (url
    ? loadFromSheet(url).then(r => ({ ...r, source: "sheet" })).catch(err => {
        console.warn("Using backup events (js/events-data.js):", err.message);
        return backup();
      })
    : Promise.resolve(backup())
  ).then(({ events, defaults, source }) => {
    const all = events.map(ev => withDefaults(ev, defaults))
      .sort((a, b) => parseDate(a.date) - parseDate(b.date));
    return { all, source };
  });
  return _eventsPromise;
}

/* Upcoming events only, sorted by date. Past events hide automatically. */
async function upcomingEvents() {
  const { all } = await loadEvents();
  const today = new Date(); today.setHours(0, 0, 0, 0);
  return all.filter(ev => parseDate(ev.endDate || ev.date) >= today);
}

async function findEvent(id) {
  const { all } = await loadEvents();
  return all.find(ev => ev.id === id);
}

function escapeHTML(s) {
  return String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function seriesBadge(series) {
  return `<span class="badge badge--${escapeHTML(series)}">${escapeHTML(series)}</span>`;
}

function eventCard(ev) {
  const tags = (ev.tags || []).map(t => `<span class="badge badge--tag">${escapeHTML(t)}</span>`).join("");
  const place = [ev.park && ev.park !== ev.name ? ev.park : "", ev.city].filter(Boolean).join(", ");
  return `
  <article class="card event-card">
    <div class="event-date">${formatDate(ev)}</div>
    <h3><a href="event.html?id=${encodeURIComponent(ev.id)}">${escapeHTML(ev.name)}</a></h3>
    <div class="event-city">${escapeHTML(place || "Location to be announced")}</div>
    <p>${seriesBadge(ev.series)}${tags}</p>
    <a class="btn btn--outline" href="event.html?id=${encodeURIComponent(ev.id)}" aria-label="Event details for ${escapeHTML(ev.name)}">Event details</a>
  </article>`;
}

document.addEventListener("DOMContentLoaded", () => {
  buildHeader();
  buildFooter();
});
