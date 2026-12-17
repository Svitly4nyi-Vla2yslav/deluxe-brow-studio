// Pre-filled WhatsApp message. Only the visitor sends it inside WhatsApp.
// No decorative emoji: some devices turn them into a replacement character.
export const WHATSAPP_PHONE = "491705277935";

const TEMPLATES = {
  de: {
    hello: "Hallo Anastasia!",
    intro: "Ich möchte einen Termin bei Deluxe Brow Studio anfragen.",
    message: "Meine Nachricht",
    name: "Name",
    contact: "Telefon / E-Mail",
    service: "Behandlung",
    date: "Wunschtermin",
    thanks: "Vielen Dank! Ich freue mich auf deine Rückmeldung.",
    unconfirmed: "Dies ist eine Anfrage, noch keine bestätigte Buchung.",
  },
  uk: {
    hello: "Привіт, Анастасіє!",
    intro: "Хочу записатися на процедуру в Deluxe Brow Studio.",
    message: "Моє повідомлення",
    name: "Ім'я",
    contact: "Телефон / Email",
    service: "Послуга",
    date: "Бажана дата та час",
    thanks: "Дякую! Чекаю на твою відповідь.",
    unconfirmed: "Це лише запит, запис ще не підтверджено.",
  },
  ru: {
    hello: "Привет, Анастасия!",
    intro: "Хочу записаться на процедуру в Deluxe Brow Studio.",
    message: "Моё сообщение",
    name: "Имя",
    contact: "Телефон / Email",
    service: "Услуга",
    date: "Желаемая дата и время",
    thanks: "Спасибо! Жду твоего ответа.",
    unconfirmed: "Это только запрос, запись пока не подтверждена.",
  },
};

const SERVICE_NAMES = {
  "Augenbrauen-Korrektur": {
    uk: "Корекція брів", ru: "Коррекция бровей",
  },
  "Augenbrauen-Färbung + Korrektur": {
    uk: "Фарбування та корекція брів", ru: "Окрашивание и коррекция бровей",
  },
  "Augenbrauen-Laminierung": {
    uk: "Ламінування брів", ru: "Ламинирование бровей",
  },
  "Augenbrauen-Laminierung + Färbung": {
    uk: "Ламінування та фарбування брів", ru: "Ламинирование и окрашивание бровей",
  },
};

// Local heuristic, with an explicit dropdown for short or ambiguous messages.
export function detectMessageLanguage(message = "") {
  const text = String(message).toLowerCase();
  if (!/[\u0400-\u04ff]/u.test(text)) return "de";
  if (/[іїєґ]/u.test(text)) return "uk";
  if (/[ыэъё]/u.test(text)) return "ru";
  if (/(?:^|[^\p{L}])(?:привет|здравствуйте|пожалуйста|спасибо|нужно|записаться|хотелось|хотела|хотел|хорошо|сегодня|сообщение|когда|можно|очень|запись|будет)(?=$|[^\p{L}])/u.test(text)) return "ru";
  if (/(?:^|[^\p{L}])(?:привіт|дякую|можна|будь|записатися|повідомлення|потрібно|сьогодні|хотіла|хотів|добре)(?=$|[^\p{L}])/u.test(text)) return "uk";
  return "uk";
}

export function resolveWhatsAppLanguage(language, message) {
  return language && language !== "auto" && Object.hasOwn(TEMPLATES, language)
    ? language : detectMessageLanguage(message);
}

export function buildWhatsAppMessage({ name, contact, service, date, time, message = "", language = "auto" }) {
  const locale = resolveWhatsAppLanguage(language, message);
  const t = TEMPLATES[locale];
  const localDate = date ? new Date(date + "T12:00:00") : null;
  const formattedDate = localDate && !Number.isNaN(localDate.getTime())
    ? new Intl.DateTimeFormat("de-DE", { day: "2-digit", month: "2-digit", year: "numeric" }).format(localDate)
    : date;
  const userMessage = String(message).trim();
  const translatedService = SERVICE_NAMES[service]?.[locale] || service;
  return [
    t.hello,
    t.intro,
    ...(userMessage ? ["", t.message + ":", userMessage] : []),
    "",
    t.name + ": " + name.trim(),
    t.contact + ": " + contact.trim(),
    t.service + ": " + translatedService,
    t.date + ": " + formattedDate + " · " + time,
    "",
    t.thanks,
    t.unconfirmed,
  ].join("\n");
}

export function buildWhatsAppLink(data) {
  return "https://wa.me/" + WHATSAPP_PHONE + "?text=" + encodeURIComponent(buildWhatsAppMessage(data));
}
