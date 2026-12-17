// Entrance at Heinrichstraße (street side), pinpointed by studio owner.
// Keep every map and directions link tied to the same coordinates.
export const STUDIO_ADDRESS = "Heinrichstraße 26, 31137 Hildesheim";
export const ENTRANCE_LAT = 52.162645;
export const ENTRANCE_LNG = 9.957270;
export const ENTRANCE_COORDS = String(ENTRANCE_LAT) + "," + String(ENTRANCE_LNG);

// User-confirmed pin; search by the street address could select the courtyard.
export const MAPS_PIN_LINK = "https://maps.app.goo.gl/z3KP3i9Vg2FQBB1X9";
export const MAPS_LINK =
  "https://www.google.com/maps/dir/?api=1&destination=" +
  encodeURIComponent(ENTRANCE_COORDS) + "&travelmode=walking";
export const MAPS_EMBED =
  "https://www.google.com/maps?q=" +
  encodeURIComponent(ENTRANCE_COORDS) + "&z=17&output=embed";

// Street-level OpenStreetMap view for mobile; marker at the same entrance point.
export const MOBILE_MAP_EMBED =
  "https://www.openstreetmap.org/export/embed.html?" +
  "bbox=9.955770%2C52.161845%2C9.958770%2C52.163445" +
  "&layer=mapnik&marker=" + encodeURIComponent(ENTRANCE_COORDS);
