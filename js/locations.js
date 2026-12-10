/* ==========================================================================
   DOOH.ph — Media locations finder (locations.html)
   Keyword search + "Filter by location" over MEDIA_LOCATIONS (js/locations-data.js),
   with a Leaflet map (Map / Satellite) and "View on map".
   ========================================================================== */

document.addEventListener("DOMContentLoaded", initLocationFinder);

function initLocationFinder() {
  const root = document.getElementById("locationFinder");
  if (!root || typeof MEDIA_LOCATIONS === "undefined") return;

  const list = document.getElementById("finderList");
  const empty = document.getElementById("finderEmpty");
  const input = document.getElementById("finderSearch");
  const filter = document.getElementById("finderFilter");
  const mapEl = document.getElementById("finderMap");
  const toggles = root.querySelectorAll("[data-map-style]");

  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const PIN = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/></svg>';
  const CAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M18.9 6c-.2-.6-.8-1-1.4-1h-11c-.7 0-1.2.4-1.4 1L3 12v8a1 1 0 0 0 1 1h1a1 1 0 0 0 1-1v-1h12v1a1 1 0 0 0 1 1h1a1 1 0 0 0 1-1v-8l-2.1-6zM6.9 7h10.2l1.1 3.1H5.8L6.9 7zM6.5 16a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm11 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3z"/></svg>';

  // Filter menu
  LOCATION_FILTERS.forEach((name) => filter.appendChild(new Option(name, name)));

  // ---- Map ---------------------------------------------------------------
  let map = null;
  const markers = new Map(); // location -> marker
  const layers = {};
  let activeLayer = "map";

  if (typeof L !== "undefined" && mapEl) {
    map = L.map(mapEl, { scrollWheelZoom: false, zoomControl: true }).setView([14.5995, 121.0437], 9);
    layers.map = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    });
    layers.satellite = L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}", {
      maxZoom: 19,
      attribution: "Tiles &copy; Esri",
    });
    layers.map.addTo(map);

    // Page scroll first; the wheel only zooms once the map has been clicked
    map.on("click", () => map.scrollWheelZoom.enable());
    mapEl.addEventListener("mouseleave", () => map.scrollWheelZoom.disable());

    const icon = L.divIcon({
      className: "finder-pin",
      html: '<svg viewBox="0 0 24 24" width="34" height="34"><path fill="#e32222" stroke="#fff" stroke-width="1.2" d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7z"/><circle cx="12" cy="9" r="2.6" fill="#fff"/></svg>',
      iconSize: [34, 34],
      iconAnchor: [17, 33],
      popupAnchor: [0, -30],
    });
    MEDIA_LOCATIONS.forEach((loc) => {
      const m = L.marker([loc.lat, loc.lng], { icon, title: loc.name })
        .bindPopup("<strong>" + esc(loc.name) + "</strong><br>" + esc(loc.area) + " &middot; " + esc(loc.traffic) + " vehicles/day");
      markers.set(loc, m);
    });
  } else if (mapEl) {
    mapEl.innerHTML = '<p class="finder-map__fallback">The map could not be loaded. Check your connection and refresh.</p>';
  }

  toggles.forEach((btn) =>
    btn.addEventListener("click", () => {
      const style = btn.dataset.mapStyle;
      if (!map || style === activeLayer) return;
      map.removeLayer(layers[activeLayer]);
      layers[style].addTo(map);
      activeLayer = style;
      toggles.forEach((b) => {
        const on = b === btn;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-pressed", String(on));
      });
    })
  );

  // ---- List --------------------------------------------------------------
  function card(loc) {
    const photo = loc.code
      ? '<img src="assets/booking/led/' + loc.code.toLowerCase() + '.jpg" alt="' + esc(loc.name) + '" loading="lazy" width="760" height="710" />'
      : '<img class="finder-item__logo" src="assets/DOOH-LOGO.png" alt="" loading="lazy" />';
    const details = loc.code
      ? '<a class="finder-item__link" href="booking-led.html#' + esc(loc.code) + '">View details</a>'
      : "";
    return (
      '<li class="finder-item">' +
      '<div class="finder-item__thumb">' + photo + "</div>" +
      '<div class="finder-item__body">' +
      "<h3>" + esc(loc.name) + "</h3>" +
      '<p class="finder-item__meta">' + PIN + "<span>" + esc(loc.area) + "</span></p>" +
      '<p class="finder-item__meta">' + CAR + "<span>" + esc(loc.traffic) + "</span></p>" +
      '<div class="finder-item__actions"><button type="button" class="finder-item__map">View on map</button>' + details + "</div>" +
      "</div></li>"
    );
  }

  let visible = [];
  function render() {
    const q = input.value.trim().toLowerCase();
    const area = filter.value;
    visible = MEDIA_LOCATIONS.filter(
      (l) => (!area || l.area === area) && (!q || (l.name + " " + l.area).toLowerCase().includes(q))
    );
    list.innerHTML = visible.map(card).join("");
    list.scrollTop = 0;
    empty.hidden = visible.length > 0;

    if (map) {
      markers.forEach((m, loc) => (visible.includes(loc) ? m.addTo(map) : m.remove()));
      if (visible.length) map.fitBounds(L.latLngBounds(visible.map((l) => [l.lat, l.lng])).pad(0.25), { maxZoom: 15 });
    }
  }

  list.addEventListener("click", (e) => {
    const btn = e.target.closest(".finder-item__map");
    if (!btn || !map) return;
    const loc = visible[[...list.children].indexOf(btn.closest(".finder-item"))];
    if (!loc) return;
    mapEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
    map.flyTo([loc.lat, loc.lng], 16, { duration: 0.8 });
    markers.get(loc).openPopup();
  });

  input.addEventListener("input", render);
  filter.addEventListener("change", render);
  root.querySelector("form").addEventListener("submit", (e) => e.preventDefault());

  render();
}
