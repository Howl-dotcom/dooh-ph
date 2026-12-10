/* ==========================================================================
   DOOH.ph — LED / digital billboard inventory
   Source: DOOH_DIGITAL_BILLBOARD_2026.pdf (18 sites). Rendered by booking-led.html.

   Fields
     code     Site code (also the deep-link:  booking-led.html#BMND6N)
     name     Title shown on the page
     area     Groups the dropdown ("Metro Manila" / "Provincial")
     photo    Image in assets/booking/  (led/<code>.jpg)
     w, h     Photo pixel size (keeps the frame the right shape)
     feet     Panel size in feet, as printed
     pixels   Panel size in pixels, as printed ("" = not printed in the PDF)
     orient   Vertical / Horizontal
     loc      Location line
     rates    Regular / Prime / Block time: [PHP, USD] each (per spot, + VAT)
     note     (optional) Extra line under the rates, e.g. a bundle price
   ========================================================================== */

const LED_RATE_LABELS = ["Regular Time", "Prime Time", "Block Time"];


const LED_SITES = [
  {"code": "BMND6N", "name": "One EDSA NB", "area": "Metro Manila", "photo": "led/bmnd6n.jpg", "w": 760, "h": 919, "feet": "282h x 78w", "pixels": "2256h x 624w", "orient": "Vertical", "loc": "GA Tower, EDSA Boni Ave., Mandaluyong", "rates": [["286.60", "5.10"], ["572.00", "10.20"], ["1,200", "21.50"]]},
  {"code": "BMKT1S", "name": "EDSA Magallanes Slex-Skyway SB", "area": "Metro Manila", "photo": "led/bmkt1s.jpg", "w": 760, "h": 684, "feet": "54.62h x 73.50w", "pixels": "833h x 1130w", "orient": "Horizontal", "loc": "67 Epifanio de los Santos Ave.", "rates": [["114.00", "2.50"], ["228.00", "4.10"], ["343.20", "6.10"]]},
  {"code": "BMND7N", "name": "EDSA Shaw Twin Display NB", "area": "Metro Manila", "photo": "led/bmnd7n.jpg", "w": 760, "h": 915, "feet": "200h x 33w (per panel)", "pixels": "1952h x 320w (per panel)", "orient": "Vertical", "loc": "69 Sierra Madre, Mandaluyong", "rates": [["143.00", "2.55"], ["286.00", "5.10"], ["429", "7.60"]]},
  {"code": "BMND5S", "name": "EDSA Boni Apo SB", "area": "Metro Manila", "photo": "led/bmnd5s.jpg", "w": 760, "h": 719, "feet": "27h x 15w", "pixels": "767h x 432w", "orient": "Vertical", "loc": "EDSA Boni Ave., Mandaluyong City, SB", "rates": [["42.90", "0.75"], ["85.80", "1.50"], ["128.70", "2.22"]]},
  {"code": "BPAS1S", "name": "C5 Bridge SB", "area": "Metro Manila", "photo": "led/bpas1s.jpg", "w": 760, "h": 719, "feet": "22.64h x 16.8w", "pixels": "864h x 640w", "orient": "Vertical", "loc": "C5 Bridge, West Rembo, Taguig City", "rates": [["28.60", "0.50"], ["57.20", "1"], ["85.80", "1.50"]]},
  {"code": "BSHW1E", "name": "EDSA Shaw EB", "area": "Metro Manila", "photo": "led/bshw1e.jpg", "w": 760, "h": 919, "feet": "15h x 8w", "pixels": "768h x 384w", "orient": "Vertical", "loc": "EDSA Shaw, Mandaluyong City, EB", "rates": [["35.00", "0.60"], ["70.00", "1.20"], ["105.00", "1.80"]]},
  {"code": "BMND1E", "name": "Ortigas La Salle EB", "area": "Metro Manila", "photo": "led/bmnd1e.jpg", "w": 760, "h": 713, "feet": "6.50h x 22.90w", "pixels": "288h x 1055w", "orient": "Horizontal", "loc": "Ortigas La Salle, Mandaluyong City, EB", "rates": [["35.00", "0.60"], ["70.00", "1.20"], ["105.00", "1.80"]]},
  {"code": "BMND1W", "name": "Ortigas La Salle WB", "area": "Metro Manila", "photo": "led/bmnd1w.jpg", "w": 760, "h": 703, "feet": "6.50h x 22.90w", "pixels": "288h x 1055w", "orient": "Horizontal", "loc": "Ortigas La Salle, Mandaluyong City, WB", "rates": [["35.00", "0.60"], ["70.00", "1.20"], ["105.00", "1.80"]]},
  {"code": "BPAS2N", "name": "Sta. Monica, Pasig City NB", "area": "Metro Manila", "photo": "led/bpas2n.jpg", "w": 760, "h": 715, "feet": "32h x 30w", "pixels": "1152h x 960w", "orient": "Vertical", "loc": "Kalayaan Bridge, BGC - Ortigas Link", "rates": [["71.50", "1.25"], ["143.00", "2.55"], ["178.75", "3.20"]]},
  {"code": "BTAG1E", "name": "32nd Ave., Entering BGC", "area": "Metro Manila", "photo": "led/btag1e.jpg", "w": 760, "h": 712, "feet": "6.30h x 22w", "pixels": "192h x 672w", "orient": "Horizontal", "loc": "32nd Avenue, BGC, Taguig City", "rates": [["28.60", "0.50"], ["57.20", "1"], ["85.80", "1.50"]]},
  {"code": "BANT1W", "name": "XentroMall Antipolo WB", "area": "Provincial", "photo": "led/bant1w.jpg", "w": 760, "h": 713, "feet": "10h x 30w", "pixels": "288h x 864w", "orient": "Horizontal", "loc": "Xentro Mall, Mambugan, Antipolo City, WB", "rates": [["28.60", "0.50"], ["57.20", "1"], ["85.80", "1.50"]]},
  {"code": "BANT1E", "name": "XentroMall Antipolo EB", "area": "Provincial", "photo": "led/bant1e.jpg", "w": 760, "h": 710, "feet": "10h x 35w", "pixels": "288h x 1056w", "orient": "Horizontal", "loc": "Xentro Mall, Mambugan, Antipolo City, EB", "rates": [["28.60", "0.50"], ["57.20", "1"], ["85.80", "1.50"]]},
  {"code": "BLIP1N", "name": "La Salle Lipa City NB", "area": "Provincial", "photo": "led/blip1n.jpg", "w": 760, "h": 704, "feet": "10h x 30w", "pixels": "288h x 864w", "orient": "Horizontal", "loc": "La Salle, Lipa City, Batangas, NB", "rates": [["28.60", "0.50"], ["57.20", "1"], ["85.80", "1.50"]]},
  {"code": "BTAR1N", "name": "McArthur Hwy., Tarlac NB", "area": "Provincial", "photo": "led/btar1n.jpg", "w": 760, "h": 710, "feet": "10h x 30w", "pixels": "288h x 864w", "orient": "Horizontal", "loc": "McArthur Hwy., Tarlac, NB", "rates": [["28.60", "0.50"], ["57.20", "1"], ["85.80", "1.50"]]},
  {"code": "BBAC3N", "name": "DBP, South Capitol Rd.", "area": "Provincial", "photo": "led/bbac3n.jpg", "w": 760, "h": 711, "feet": "35h x 15w", "pixels": "1320h x 720w", "orient": "Vertical", "loc": "South Capitol Rd. cor. Gatuslao Street, Bacolod", "rates": [["25.00", "0.42"], ["50.00", "0.84"], ["75.00", "1.27"]], "note": "Bundle: ₱75.00 (3 LEDs)"},
  {"code": "BBAC2N", "name": "Ayala Mall, Capitol Rd", "area": "Provincial", "photo": "led/bbac2n.jpg", "w": 760, "h": 711, "feet": "35h x 15w", "pixels": "1320h x 720w", "orient": "Vertical", "loc": "South Capitol Rd. cor. Gatuslao Street, Bacolod", "rates": [["25.00", "0.42"], ["50.00", "0.84"], ["75.00", "1.27"]], "note": "Bundle: ₱75.00 (3 LEDs)"},
  {"code": "BBAC1S", "name": "Capitol Park & Lagoon", "area": "Provincial", "photo": "led/bbac1s.jpg", "w": 760, "h": 715, "feet": "35h x 15w", "pixels": "1320h x 720w", "orient": "Vertical", "loc": "Capital Park & Lagoon, Lacson Street Rd. cor. Gatuslao Street, Bacolod", "rates": [["25.00", "0.42"], ["50.00", "0.84"], ["75.00", "1.27"]], "note": "Bundle: ₱75.00 (3 LEDs)"},
  {"code": "BCLK1W", "name": "Manuel A. Roxas cor. Friendship Gate, Clark Pampanga WB", "area": "Provincial", "photo": "led/bclk1w.jpg", "w": 760, "h": 713, "feet": "20h x 30w", "pixels": "", "orient": "Horizontal", "loc": "Manuel A. Roxas WB & Friendship Gate", "rates": [["68.00", "1.00"], ["136.00", "2.00"], ["204.00", "3.00"]]}
];
