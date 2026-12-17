import test from "node:test";
import assert from "node:assert/strict";
import { buildWhatsAppLink, buildWhatsAppMessage, WHATSAPP_PHONE } from "../src/whatsapp.js";

const draft = {
  name: "  Anna Beispiel ", contact: "+49 151 12345678",
  service: "Augenbrauen-Laminierung", date: "2027-01-07",
  time: "14:00", message: "Bitte möglichst am Fenster. 😊",
};

test("all booking details reach WhatsApp intact in the pre-filled message", () => {
  const url = new URL(buildWhatsAppLink(draft));
  assert.equal(url.origin, "https://wa.me");
  assert.equal(url.pathname, "/" + WHATSAPP_PHONE);
  const text = url.searchParams.get("text");
  assert.equal(text, buildWhatsAppMessage(draft));
  assert.match(text, /Anna Beispiel/);
  assert.match(text, /Augenbrauen-Laminierung/);
  assert.match(text, /07\.01\.2027 um 14:00/);
  assert.match(text, /Bitte möglichst am Fenster\. 😊/);
  assert.match(text, /Telefon \/ E-Mail: \+49 151 12345678/);
});
test("optional message is omitted when empty", () => {
  assert.doesNotMatch(buildWhatsAppMessage({ ...draft, message: " " }), /Nachricht:/);
});
