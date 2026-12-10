/* ==========================================================================
   DOOH.ph — Lightbox inventory
   Source: light_box.pdf (6 locations; most have an A and a B face). Rendered by booking-lightbox.html.
   Fields: code, name, area, codes, photos[] (one per face), map, w/h, size, traffic, loc, faces,
           rent (per face / month), prod, install. Prices + VAT.
   ========================================================================== */
const LIGHTBOX_SITES = [
  { code: "CSHW1", name: "Shaw / EDSA Intersection CSHW1", area: "Shaw / EDSA Intersection", codes: "CSHW1A / CSHW1B", photos: ["lightbox/CSHW1-a.jpg", "lightbox/CSHW1-b.jpg"], map: "lightbox/CSHW1-map.jpg", w: 800, h: 619, size: "6.5'H x 4.5'W", traffic: "300,000", loc: "EDSA - Shaw Boulevard", faces: 2, rent: "P15,000.00", prod: "P2,340.00", install: "P292.50" },
  { code: "CSHW2", name: "Shaw / EDSA Intersection CSHW2", area: "Shaw / EDSA Intersection", codes: "CSHW2A / CSHW2B", photos: ["lightbox/CSHW2-a.jpg", "lightbox/CSHW2-b.jpg"], map: "lightbox/CSHW2-map.jpg", w: 800, h: 619, size: "6.5'H x 4.5'W", traffic: "300,000", loc: "EDSA - Shaw Boulevard", faces: 2, rent: "P15,000.00", prod: "P2,340.00", install: "P292.50" },
  { code: "CSHW3", name: "Shaw / EDSA Intersection CSHW3", area: "Shaw / EDSA Intersection", codes: "CSHW3A / CSHW3B", photos: ["lightbox/CSHW3-a.jpg", "lightbox/CSHW3-b.jpg"], map: "lightbox/CSHW3-map.jpg", w: 800, h: 619, size: "6.5'H x 4.5'W", traffic: "300,000", loc: "EDSA - Shaw Boulevard", faces: 2, rent: "P15,000.00", prod: "P2,340.00", install: "P292.50" },
  { code: "CSHW4", name: "Shaw / EDSA Intersection CSHW4", area: "Shaw / EDSA Intersection", codes: "CSHW4A / CSHW4B", photos: ["lightbox/CSHW4-a.jpg", "lightbox/CSHW4-b.jpg"], map: "lightbox/CSHW4-map.jpg", w: 800, h: 619, size: "6.5'H x 4.5'W", traffic: "300,000", loc: "EDSA - Shaw Boulevard", faces: 2, rent: "P15,000.00", prod: "P2,340.00", install: "P292.50" },
  { code: "CSHW5", name: "Shaw / EDSA Intersection CSHW5", area: "Shaw / EDSA Intersection", codes: "CSHW5A / CSHW5B", photos: ["lightbox/CSHW5-a.jpg", "lightbox/CSHW5-b.jpg"], map: "lightbox/CSHW5-map.jpg", w: 800, h: 619, size: "6'H x 4'W", traffic: "300,000", loc: "EDSA - Shaw Boulevard", faces: 2, rent: "P15,000.00", prod: "P1,920.00", install: "P240.00" },
  { code: "CORT1", name: "EDSA Eastbound, Julia Vargas", area: "EDSA - Julia Vargas", codes: "CORT1", photos: ["lightbox/CORT1-a.jpg"], map: "lightbox/CORT1-map.jpg", w: 800, h: 619, size: "9'H x 3'W", traffic: "300,000", loc: "EDSA - Julia Vargas", faces: 1, rent: "P20,000.00", prod: "P2,160.00", install: "P270.00" },
];
