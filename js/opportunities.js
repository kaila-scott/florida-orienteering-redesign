/* =====================================================================
   OPPORTUNITIES TO ORIENTEER — list, calendar and map views
   Live events: Google Sheet (js/config.js) or backup js/events-data.js
   Anytime courses: js/events-data.js
   ===================================================================== */

(async function () {
  const events = await upcomingEvents();
  let seriesFilter = "all";
  let showAnytime = true;
  let calMonth = null;   // Date set to the 1st of the month being shown
  let map = null, eventLayer = null, anytimeLayer = null;

  const filtered = () => seriesFilter === "all" ? events : events.filter(e => e.series === seriesFilter);
  const detailLink = ev => `event.html?id=${encodeURIComponent(ev.id)}`;

  /* ---------- Series filter ---------- */
  const select = document.getElementById("series-filter");
  [...new Set(events.map(e => e.series))].sort().forEach(s => {
    const o = document.createElement("option");
    o.value = s; o.textContent = s;
    select.appendChild(o);
  });
  select.addEventListener("change", () => { seriesFilter = select.value; renderAll(); });

  /* ---------- Tabs ---------- */
  const tabs = [...document.querySelectorAll('[role="tab"]')];
  tabs.forEach((tab, i) => {
    tab.addEventListener("click", () => showView(tab.dataset.view, true));
    // Arrow keys move between tabs (standard tab pattern)
    tab.addEventListener("keydown", e => {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      const next = tabs[(i + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length];
      next.focus(); showView(next.dataset.view, true);
    });
  });

  function showView(view, updateHash) {
    tabs.forEach(t => {
      const on = t.dataset.view === view;
      t.setAttribute("aria-selected", on);
      t.tabIndex = on ? 0 : -1;
      document.getElementById("view-" + t.dataset.view).hidden = !on;
    });
    if (view === "map") initMap();
    if (updateHash) history.replaceState(null, "", "#" + view);
  }

  /* ---------- List view ---------- */
  function renderList() {
    const list = filtered();
    const count = list.length;
    document.getElementById("event-results-status").textContent =
      `${count} upcoming ${count === 1 ? "event" : "events"} found${seriesFilter === "all" ? "" : " for " + seriesFilter}.`;
    document.getElementById("event-list").innerHTML = list.length
      ? list.map(eventCard).join("")
      : `<p class="muted">No upcoming events for this series.</p>`;
  }

  /* ---------- Calendar view ---------- */
  function renderCalendar() {
    if (!calMonth) {
      // Start on the month of the next upcoming event
      const start = events.length ? parseDate(events[0].date) : new Date();
      calMonth = new Date(start.getFullYear(), start.getMonth(), 1);
    }
    const y = calMonth.getFullYear(), m = calMonth.getMonth();
    document.getElementById("cal-title").textContent =
      calMonth.toLocaleDateString("en-US", { month: "long", year: "numeric" });

    const daysInMonth = new Date(y, m + 1, 0).getDate();
    const lead = new Date(y, m, 1).getDay();
    let html = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
      .map(d => `<div class="dow">${d}</div>`).join("");
    for (let i = 0; i < lead; i++) html += `<div class="day empty"></div>`;

    const monthEvents = [];
    for (let d = 1; d <= daysInMonth; d++) {
      const day = new Date(y, m, d);
      const todays = filtered().filter(ev => {
        const s = parseDate(ev.date), e = parseDate(ev.endDate || ev.date);
        return day >= s && day <= e;
      });
      todays.forEach(ev => { if (!monthEvents.includes(ev)) monthEvents.push(ev); });
      // Grid links are mouse shortcuts; keyboard/screen-reader users get the list below
      html += `<div class="day"><span class="num">${d}</span>` +
        todays.map(ev => `<a class="${escapeHTML(ev.series)}" href="${detailLink(ev)}" tabindex="-1" title="${escapeHTML(ev.name)}">${escapeHTML(ev.series)}: ${escapeHTML(ev.city || ev.name)}</a>`).join("") +
        `</div>`;
    }
    document.getElementById("cal-grid").innerHTML = html;

    // Text list under the grid (readable on phones and by screen readers)
    document.getElementById("cal-list").innerHTML = monthEvents.length
      ? `<h3>Events this month</h3><ul class="link-list">` + monthEvents.map(ev =>
          `<li><strong>${formatDate(ev)}</strong> — <a href="${detailLink(ev)}">${escapeHTML(ev.name)}</a> ${seriesBadge(ev.series)}</li>`
        ).join("") + `</ul>`
      : `<p class="muted">No events this month.</p>`;
  }
  document.getElementById("cal-prev").addEventListener("click", () => {
    calMonth = new Date(calMonth.getFullYear(), calMonth.getMonth() - 1, 1); renderCalendar();
  });
  document.getElementById("cal-next").addEventListener("click", () => {
    calMonth = new Date(calMonth.getFullYear(), calMonth.getMonth() + 1, 1); renderCalendar();
  });

  /* ---------- Map view (Leaflet + OpenStreetMap) ---------- */
  function initMap() {
    if (typeof L === "undefined") {
      document.getElementById("event-map").innerHTML =
        `<div class="placeholder">The map could not load. Check your internet connection, or use the List or Calendar view.</div>`;
      return;
    }
    if (!map) {
      map = L.map("event-map").setView([28.3, -82.4], 6);   // centered on Florida
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 18,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      }).addTo(map);
      eventLayer = L.layerGroup().addTo(map);
      anytimeLayer = L.layerGroup().addTo(map);
    }
    setTimeout(() => map.invalidateSize(), 50);
    renderMarkers();
  }

  // Green circle for anytime courses so they look different from live events
  const anytimeStyle = { radius: 7, color: "#1f5130", weight: 2, fillColor: "#ffffff", fillOpacity: 1 };

  function renderMarkers() {
    if (!map) return;
    eventLayer.clearLayers();
    anytimeLayer.clearLayers();
    filtered().filter(ev => ev.lat && ev.lng).forEach(ev => {
      L.marker([ev.lat, ev.lng], { alt: ev.name, title: ev.name }).addTo(eventLayer).bindPopup(
        `<strong>${escapeHTML(ev.name)}</strong><br>${formatDate(ev)}<br>${seriesBadge(ev.series)}<br>` +
        `<a href="${detailLink(ev)}" aria-label="Event details for ${escapeHTML(ev.name)}">Event details</a>`
      );
    });
    if (showAnytime) {
      PERMANENT_COURSES.forEach(c => L.circleMarker([c.lat, c.lng], anytimeStyle).addTo(anytimeLayer).bindPopup(
        `<strong>${escapeHTML(c.park)}</strong><br>Permanent course · ${escapeHTML(c.city)}<br>` +
        `<a href="#permanent">Maps &amp; how-to</a>`));
      ROYO_COURSES.forEach(c => L.circleMarker([c.lat, c.lng], anytimeStyle).addTo(anytimeLayer).bindPopup(
        `<strong>${escapeHTML(c.park)}</strong><br>ROYO course · ${escapeHTML(c.city)}` +
        (c.note ? ` (${escapeHTML(c.note)})` : "") + `<br><a href="#royo">How it works</a>`));
    }
    const noLoc = filtered().filter(ev => !(ev.lat && ev.lng));
    document.getElementById("map-missing").innerHTML = noLoc.length
      ? `Not shown on map (location TBD): ${noLoc.map(ev => `<a href="${detailLink(ev)}">${escapeHTML(ev.name)}</a>`).join(", ")}`
      : "";
  }
  document.getElementById("show-anytime").addEventListener("change", e => {
    showAnytime = e.target.checked; renderMarkers();
  });

  /* ---------- Anytime courses ---------- */
  document.getElementById("permanent-list").innerHTML = PERMANENT_COURSES.map(c => `
    <article class="card">
      <h4>${escapeHTML(c.park)}</h4>
      <p class="muted">${escapeHTML(c.city)} · <a href="${c.what3words}">Start location<span class="visually-hidden"> for ${escapeHTML(c.park)}</span> (what3words)</a></p>
      <ul class="link-list">
        ${c.maps.map(m => `<li><a href="${m.url}">${escapeHTML(m.label)}<span class="visually-hidden"> – ${escapeHTML(c.park)}</span> (PDF)</a></li>`).join("")}
        <li><a href="${c.results}">Results on MapRun<span class="visually-hidden"> – ${escapeHTML(c.park)}</span></a></li>
      </ul>
    </article>`).join("");

  document.getElementById("royo-list").innerHTML = ROYO_COURSES.map(c => `
    <tr>
      <td>${escapeHTML(c.park)}${c.note ? ` <span class="muted">(${escapeHTML(c.note)})</span>` : ""}</td>
      <td>${escapeHTML(c.city)}</td>
      <td><a href="https://what3words.com/${c.w3w}">${escapeHTML(c.w3w)}<span class="visually-hidden"> – start for ${escapeHTML(c.park)}</span></a></td>
    </tr>`).join("");
  document.querySelectorAll(".royo-page-link").forEach(a => a.href = ROYO_PAGE);

  function renderAll() { renderList(); renderCalendar(); renderMarkers(); }

  renderAll();
  const start = location.hash.replace("#", "");
  showView(["list", "calendar", "map"].includes(start) ? start : "list");
  // If the page was opened at an anchor (e.g. #royo), jump there now that content exists
  if (start && !["list", "calendar", "map"].includes(start)) {
    const target = document.getElementById(start);
    if (target) target.scrollIntoView();
  }
})();
