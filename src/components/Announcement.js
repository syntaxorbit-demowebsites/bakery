export default function Announcement() {
  const messages = [
    'Free delivery inside Ring Road on orders over Rs. 1,500',
    'Fresh bakes from the oven every morning at 7 AM',
    'Order by WhatsApp — we reply the same day',
    'Custom celebration cakes — 48 hours notice please',
  ];
  const items = [...messages, ...messages];
  return (
    <div className="announcement" aria-label="Bakery announcements">
      <div className="announcement-track">
        {items.map((m, i) => (
          <span key={i}>{m}</span>
        ))}
      </div>
    </div>
  );
}
