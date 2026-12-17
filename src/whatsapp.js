// Build a pre-filled WhatsApp message. Only the visitor can actually send it.
export const WHATSAPP_PHONE = "491705277935";

export function buildWhatsAppMessage({ name, contact, service, date, time, message }) {
  const localDate = date ? new Date(date + "T12:00:00") : null;
  const formattedDate = localDate && !Number.isNaN(localDate.getTime())
    ? new Intl.DateTimeFormat("de-DE", { day: "2-digit", month: "2-digit", year: "numeric" }).format(localDate)
    : date;
  return [
    "Hallo Anastasia! 👋",
    "Ich möchte einen Termin bei Deluxe Brow Studio anfragen.",
    "",
    "Name: " + name.trim(),
    "Telefon / E-Mail: " + contact.trim(),
    "Behandlung: " + service,
    "Wunschtermin: " + formattedDate + " um " + time + " Uhr",
    ...(message.trim() ? ["Nachricht: " + message.trim()] : []),
    "",
    "Vielen Dank! Ich freue mich auf deine Rückmeldung.",
    "Dies ist eine Anfrage, noch keine bestätigte Buchung.",
  ].join("\n");
}

export function buildWhatsAppLink(data) {
  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(buildWhatsAppMessage(data))}`;
}
