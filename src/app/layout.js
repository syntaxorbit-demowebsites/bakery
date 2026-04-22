import '@/styles/site.css';
import '@/styles/admin.css';

export const metadata = {
  title: 'Honeycrumb — Artisan Bakery',
  description: 'Baked fresh, served warm. Freshly crafted breads, cakes, pastries and more from Honeycrumb Bakery.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Lilita+One&family=Nunito:wght@400;500;600;700;800&family=Caveat:wght@500;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
