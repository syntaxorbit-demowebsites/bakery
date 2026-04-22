import Announcement from '@/components/Announcement';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatWhatsapp from '@/components/FloatWhatsapp';
import NewsletterPopup from '@/components/NewsletterPopup';
import CartDrawer from '@/components/CartDrawer';
import Toast from '@/components/admin/Toast';

export default function SiteLayout({ children }) {
  return (
    <>
      <Announcement />
      <Header />
      <main>{children}</main>
      <Footer />
      <FloatWhatsapp />
      <CartDrawer />
      <NewsletterPopup />
      <Toast />
    </>
  );
}
