/* =====================================================================
   EVENT DETAIL TEMPLATE
   One page (event.html) shows any event: event.html?id=EVENT-ID
   The id must match an "id" in js/events-data.js
   ===================================================================== */

(async function () {
  const id = new URLSearchParams(location.search).get("id");
  const ev = await findEvent(id);
  const main = document.getElementById("event-content");

  if (!ev) {
    document.title = "Event not found | Florida Orienteering";
    document.getElementById("event-title").textContent = "Event not found";
    main.innerHTML = `<p>We couldn't find that event. It may have been moved or removed.</p>
      <a class="btn" href="opportunities.html">See all events</a>`;
    return;
  }

  document.title = `${ev.name} | Florida Orienteering`;
  document.getElementById("event-title").textContent = ev.name;
  document.getElementById("event-subtitle").innerHTML =
    `${formatDate(ev)} · ${seriesBadge(ev.series)} ${(ev.tags || []).map(t => `<span class="badge badge--tag">${escapeHTML(t)}</span>`).join("")}`;

  const TBA = `<span class="tba">To be announced</span>`;
  const val = v => v ? escapeHTML(v) : TBA;

  const mapsLink = ev.address
    ? ` <a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ev.address)}">Open in Google Maps</a>` : "";
  const w3w = ev.what3words
    ? `<a href="${ev.what3words}">what3words location</a>` : TBA;

  const rows = [
    ["Date", formatDate(ev)],
    ["Hosted by", escapeHTML(ev.series)],
    ["Park", val(ev.park)],
    ["City", val(ev.city)],
    ["Full park address", (ev.address ? escapeHTML(ev.address) + mapsLink : TBA)],
    ["Staging location", val(ev.staging)],
    ["Exact pin", w3w],
    ["Start window", val(ev.startWindow)],
    ["Courses close", val(ev.coursesClose)],
    ["Pricing", val(ev.price)],
    ["Parking", val(ev.parking)],
    ["Special access", ev.access ? escapeHTML(ev.access) : "None noted"]
  ].map(([k, v]) => `<tr><th scope="row">${k}</th><td>${v}</td></tr>`).join("");

  const reg = (ev.registration || []).length
    ? `<div class="btn-row">${ev.registration.map((r, i) =>
        `<a class="btn ${i ? "btn--outline" : ""}" href="${r.url}">${escapeHTML(r.label)}</a>`).join("")}</div>`
    : `<p class="tba">Registration details will be posted soon.</p>`;

  const external = ev.externalPage && ev.series !== "FLO"
    ? `<div class="alert">This event is hosted by <strong>${escapeHTML(ev.series)}</strong>. For full details, see the
         <a href="${ev.externalPage}">${escapeHTML(ev.series)} event page</a>.</div>` : "";

  const parkingAlert = ev.parking
    ? `<div class="alert"><strong>Parking:</strong> ${escapeHTML(ev.parking)}</div>` : "";

  main.innerHTML = `
    <div class="event-detail">
      <div>
        ${external}
        ${parkingAlert}
        <h2>Event information</h2>
        <table class="info-table">${rows}</table>
        ${ev.notes ? `<h2 style="margin-top:2rem">Additional notes</h2><p>${escapeHTML(ev.notes)}</p>` : ""}
      </div>
      <aside>
        <div class="card">
          <h2>How to pre-register</h2>
          ${reg}
        </div>
        ${ev.whatToBring ? `<div class="card" style="margin-top:1rem">
          <h2>What to bring</h2>
          <p>${escapeHTML(ev.whatToBring)}</p>
        </div>` : ""}
        <p style="margin-top:1rem"><a href="opportunities.html">← Back to all events</a></p>
      </aside>
    </div>`;
})();
