// Central contact info for Honeycrumb Bakery (Nepal).
// All cart inquiries funnel through these handles.
export const CONTACT = {
  name: 'Honeycrumb Bakery',
  phoneDisplay: '+977 984-1234567',
  phoneRaw: '9779841234567',
  whatsappNumber: '9779841234567',
  viberNumber: '9779841234567',
  instagram: 'honeycrumb.np',
  facebook: 'honeycrumbnp',
  email: 'hello@honeycrumb.com.np',
  address: 'Jhamsikhel, Lalitpur',
  city: 'Kathmandu Valley, Nepal',
  hours: 'Sun–Fri · 7am–8pm  |  Sat · 8am–6pm',
};

export const CURRENCY = {
  symbol: 'Rs.',
  code: 'NPR',
};

export function formatPrice(value) {
  const n = Number(value) || 0;
  return `${CURRENCY.symbol} ${Math.round(n).toLocaleString('en-IN')}`;
}

export function buildOrderMessage(items) {
  if (!items?.length) {
    return `Hello ${CONTACT.name}! I'd like to ask about your bakes.`;
  }
  const lines = [
    `Hello ${CONTACT.name}! 🥐`,
    `I'd like to place an order for:`,
    '',
  ];
  let total = 0;
  items.forEach((it) => {
    const sub = it.price * it.qty;
    total += sub;
    lines.push(`• ${it.qty}× ${it.name} — ${formatPrice(sub)}`);
  });
  lines.push('', `Total: ${formatPrice(total)}`, '', 'Please confirm availability & delivery. Thank you!');
  return lines.join('\n');
}

export function whatsappUrl(message) {
  return `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
export function viberUrl(message) {
  // Opens Viber chat on devices where it is installed.
  return `viber://chat?number=%2B${CONTACT.viberNumber}&text=${encodeURIComponent(message)}`;
}
export function instagramUrl() {
  return `https://www.instagram.com/${CONTACT.instagram}/`;
}
export function messengerUrl() {
  return `https://m.me/${CONTACT.facebook}`;
}
export function telUrl() {
  return `tel:+${CONTACT.phoneRaw}`;
}
export function smsUrl(message) {
  return `sms:+${CONTACT.phoneRaw}?body=${encodeURIComponent(message)}`;
}
