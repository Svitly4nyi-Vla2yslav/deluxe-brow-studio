import test from "node:test";
import assert from "node:assert/strict";
import {
  buildWhatsAppLink, buildWhatsAppMessage, WHATSAPP_PHONE,
  detectMessageLanguage, resolveWhatsAppLanguage,
} from "../src/whatsapp.js";

const draft = {
  name: "  Anna Beispiel ", contact: "+49 151 12345678",
  service: "Augenbrauen-Laminierung", date: "2027-01-07",
  time: "14:00", message: "Bitte möglichst am Fenster.",
};

test("German note appears before all booking details", () => {
  const url = new URL(buildWhatsAppLink(draft));
  assert.equal(url.origin, "https://wa.me");
  assert.equal(url.pathname, "/" + WHATSAPP_PHONE);
  const text = url.searchParams.get("text");
  assert.equal(text, buildWhatsAppMessage(draft));
  assert.match(text, /^Hallo Anastasia!/);
  assert.ok(text.indexOf("Bitte möglichst am Fenster.") < text.indexOf("Name: Anna Beispiel"));
  assert.match(text, /Augenbrauen-Laminierung/);
  assert.match(text, /07\.01\.2027 · 14:00/);
  assert.match(text, /Telefon \/ E-Mail: \+49 151 12345678/);
  assert.equal(text.includes("\uFFFD"), false);
});

test("Ukrainian auto-detection gives correct greeting, service and details", () => {
  const data = {
    ...draft, name: "Vladyslav Svitlychnyi",
    contact: "svetli4nuyvla2islav@gmail.com",
    service: "Augenbrauen-Laminierung + Färbung",
    message: "це тест контактної форми\nбудь ласка прийшли мені скріншот цього повідомлення",
  };
  assert.equal(detectMessageLanguage(data.message), "uk");
  const text = new URL(buildWhatsAppLink(data)).searchParams.get("text");
  assert.match(text, /^Привіт, Анастасіє!/u);
  assert.match(text, /Моє повідомлення:\nце тест контактної форми\nбудь ласка/u);
  assert.ok(text.indexOf("будь ласка") < text.indexOf("Ім'я:"));
  assert.match(text, /Послуга: Ламінування та фарбування брів/u);
  assert.match(text, /svetli4nuyvla2islav@gmail.com/);
  assert.equal(text.includes("\uFFFD"), false);
});

test("Russian language detection and manual override", () => {
  assert.equal(detectMessageLanguage("Здравствуйте, хочу записаться на процедуру"), "ru");
  assert.equal(resolveWhatsAppLanguage("ru", "це український текст"), "ru");
  const text = buildWhatsAppMessage({
    ...draft, language:"ru", message:"Пожалуйста, напишите мне.",
    service: "Augenbrauen-Korrektur",
  });
  assert.match(text, /^Привет, Анастасия!/u);
  assert.match(text, /Моё сообщение:\nПожалуйста/u);
  assert.match(text, /Услуга: Коррекция бровей/u);
});

test("empty or Latin-only messages default to German; no empty note", () => {
  assert.equal(detectMessageLanguage(""), "de");
  assert.equal(detectMessageLanguage("please call me"), "de");
  const text = buildWhatsAppMessage({ ...draft, message:" " });
  assert.doesNotMatch(text, /Meine Nachricht:/);
  assert.match(text, /^Hallo Anastasia!/);
});

test("language selection overrides auto-detection", () => {
  assert.equal(resolveWhatsAppLanguage("de", "привіт"), "de");
  assert.equal(resolveWhatsAppLanguage("auto", "это тест"), "ru");
});
