/** Digits only, with country code (e.g. 59170000000). */
export function getWhatsAppNumber() {
  const raw =
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim() || "59170000000";
  return raw.replace(/\D/g, "");
}

export function buildSalidaAhoraUrl(productName: string) {
  const phone = getWhatsAppNumber();
  const message = `Quiero sacar a ${productName} en el siguiente horario:`;
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}
