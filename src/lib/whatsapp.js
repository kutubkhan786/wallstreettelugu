export function whatsappNumber() {
  return String(import.meta.env.VITE_WHATSAPP_NUMBER || "").replace(/\D/g, "");
}

export function whatsappLink(message) {
  const number = whatsappNumber();
  if (!number) return null;
  const text = encodeURIComponent(
    message ||
      "Hello Wall Street Telugu, I would like to ask about the trading community.",
  );
  return `https://wa.me/${number}?text=${text}`;
}
