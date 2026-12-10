/* ==========================================================================
   DOOH.ph — Media locations (locations.html)
   Mirrors the list on dooh.ph/media-locations.

   Fields
     name      Title in the list
     area      Filter group: Visayas / Provincial / Mandaluyong / SLEX / NLEX / NCR / C5 / EDSA
     traffic   Vehicles per day, as shown on dooh.ph
     code      Matching site code in js/sites-led.js ("" = no match yet).
               Drives the photo (assets/booking/led/<code>.jpg) and the
               "View details" link (booking-led.html#<code>)
     lat, lng  Map pin

   TODO(confirm): the pins are approximate (placed by hand from the street
   names) and some code matches are best guesses. Check these against the
   live site and adjust lat/lng here:
     - EDSA - Deca Tower and both Boni Avenue Station entries have no code yet
     - C5 Makati is matched to BPAS1S (C5 Bridge SB, Taguig)
   ========================================================================== */

const MEDIA_LOCATIONS = [
  { name: "Antipolo City - Xentro Mall", area: "Provincial", traffic: "80,000", code: "BANT1W", lat: 14.6181, lng: 121.1619 },
  { name: "Antipolo City - Xentro Mall", area: "Provincial", traffic: "80,000", code: "BANT1E", lat: 14.6177, lng: 121.1623 },
  { name: "EDSA - G.A. Tower", area: "Mandaluyong", traffic: "200,695", code: "BMND6N", lat: 14.5738, lng: 121.0453 },
  { name: "EDSA - Deca Tower", area: "Mandaluyong", traffic: "200,695", code: "", lat: 14.5768, lng: 121.0482 },
  { name: "EDSA - Magallanes", area: "EDSA", traffic: "300,000", code: "BMKT1S", lat: 14.5417, lng: 121.0199 },
  { name: "EDSA - Shaw Boulevard", area: "Mandaluyong", traffic: "200,695", code: "BSHW1E", lat: 14.5812, lng: 121.0541 },
  { name: "EDSA - Boni Avenue", area: "Mandaluyong", traffic: "200,695", code: "BMND5S", lat: 14.5733, lng: 121.0448 },
  { name: "Ortigas Avenue - La Salle Westbound", area: "Mandaluyong", traffic: "200,695", code: "BMND1W", lat: 14.5996, lng: 121.0500 },
  { name: "Ortigas Avenue - La Salle Eastbound", area: "Mandaluyong", traffic: "200,695", code: "BMND1E", lat: 14.5994, lng: 121.0506 },
  { name: "C5 Makati", area: "C5", traffic: "225,115", code: "BPAS1S", lat: 14.5498, lng: 121.0605 },
  { name: "EDSA - Boni Avenue Station Southbound", area: "Mandaluyong", traffic: "200,695", code: "", lat: 14.5741, lng: 121.0456 },
  { name: "EDSA - Boni Avenue Station Northbound", area: "Mandaluyong", traffic: "200,695", code: "", lat: 14.5743, lng: 121.0459 },
  { name: "Lipa - De La Salle", area: "Provincial", traffic: "80,000", code: "BLIP1N", lat: 13.9560, lng: 121.1620 },
];

// Same options as the "Filter by location" menu on dooh.ph
const LOCATION_FILTERS = ["Visayas", "Provincial", "Mandaluyong", "SLEX", "NLEX", "NCR", "C5", "EDSA"];
