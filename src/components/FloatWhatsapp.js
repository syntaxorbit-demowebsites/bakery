import { whatsappUrl } from '@/lib/contact';

export default function FloatWhatsapp() {
  const msg = 'Namaste Honeycrumb! I have a question about your bakes.';
  return (
    <a
      href={whatsappUrl(msg)}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-float"
      aria-label="Chat on WhatsApp"
      title="Chat on WhatsApp"
    >
      💬
    </a>
  );
}
