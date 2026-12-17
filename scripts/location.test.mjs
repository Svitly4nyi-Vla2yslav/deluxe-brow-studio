import test from "node:test";
import assert from "node:assert/strict";
import {
  STUDIO_ADDRESS, ENTRANCE_COORDS, MAPS_LINK, MAPS_PIN_LINK,
  MAPS_EMBED, MOBILE_MAP_EMBED,
} from "../src/location.js";

test("the address and both maps identify the user-confirmed street entrance", () => {
  assert.equal(STUDIO_ADDRESS, "Heinrichstraße 26, 31137 Hildesheim");
  assert.equal(ENTRANCE_COORDS, "52.162645,9.95727");
  const route = new URL(MAPS_LINK);
  assert.equal(route.searchParams.get("destination"), ENTRANCE_COORDS);
  assert.equal(route.searchParams.get("travelmode"), "walking");
  assert.equal(MAPS_PIN_LINK, "https://maps.app.goo.gl/z3KP3i9Vg2FQBB1X9");
  assert.equal(new URL(MAPS_EMBED).searchParams.get("q"), ENTRANCE_COORDS);
  assert.equal(new URL(MOBILE_MAP_EMBED).searchParams.get("marker"), ENTRANCE_COORDS);
});
