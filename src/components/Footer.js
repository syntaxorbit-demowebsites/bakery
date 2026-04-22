import Link from 'next/link';
import { CONTACT } from '@/lib/contact';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link href="/" className="brand">
              <span className="brand-mark" aria-hidden="true">H</span>
              Honeycrumb
            </Link>
            <p className="footer-intro">
              A small-batch artisan bakery in the heart of Lalitpur, baking fresh
              every morning since 1985. Baked fresh, served warm.
            </p>
            <div className="socials" aria-label="Social links">
              <a href="#" className="social-btn" aria-label="Instagram">📷</a>
              <a href="#" className="social-btn" aria-label="Facebook">f</a>
              <a href="#" className="social-btn" aria-label="TikTok">♪</a>
              <a href="#" className="social-btn" aria-label="YouTube">▶</a>
            </div>
          </div>

          <div>
            <h4>Shop</h4>
            <ul>
              <li><Link href="/shop/">All Bakes</Link></li>
              <li><Link href="/shop/?category=Breads">Breads</Link></li>
              <li><Link href="/shop/?category=Cakes">Cakes</Link></li>
              <li><Link href="/shop/?category=Pastries">Pastries</Link></li>
              <li><Link href="/shop/?category=Seasonal">Seasonal</Link></li>
            </ul>
          </div>

          <div>
            <h4>Visit</h4>
            <ul>
              <li>{CONTACT.address}</li>
              <li>{CONTACT.city}</li>
              <li>{CONTACT.hours}</li>
              <li>{CONTACT.phoneDisplay}</li>
            </ul>
          </div>

          <div>
            <h4>Company</h4>
            <ul>
              <li><Link href="/about/">About us</Link></li>
              <li><a href="#">Wholesale</a></li>
              <li><a href="#">Catering</a></li>
              <li><a href="#">Careers</a></li>
              <li><Link href="/admin/">Admin</Link></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Honeycrumb Bakery. All rights reserved.</span>
          <span>Crafted in Kathmandu with butter and care.</span>
        </div>
      </div>
    </footer>
  );
}
