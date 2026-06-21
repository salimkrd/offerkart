import { brand, links, navLinks } from '../data/siteData.js';

const footerLinks = [
  ...navLinks.filter((link) => link.label !== 'How It Works'),
  { label: 'Privacy Policy', href: '#' },
  { label: 'Affiliate Disclosure', href: '#affiliate-disclosure' },
];

const socialItems = [
  { label: 'Instagram', href: links.instagram },
  { label: 'Facebook', href: links.facebook },
  { label: 'WhatsApp', href: links.whatsapp, external: true },
  { label: 'Telegram', href: links.telegram },
  { label: 'YouTube', href: links.youtube },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <a href="#home" aria-label="OfferKart home">
            <img src={brand.logo} alt="OfferKart logo" />
          </a>
          <p className="footer-tagline">{brand.tagline}</p>
          <p>Your daily destination for smart deals, trusted offers, and maximum savings.</p>
        </div>

        <nav aria-label="Footer links">
          <h2>Links</h2>
          <div className="footer-links">
            {footerLinks.map((link) => (
              <a href={link.href} key={`${link.label}-${link.href}`}>
                {link.label}
              </a>
            ))}
          </div>
        </nav>

        <div>
          <h2>Social</h2>
          <div className="footer-links">
            {socialItems.map((item) => (
              <a
                href={item.href}
                key={item.label}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noreferrer' : undefined}
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="container footer-bottom">
        <p>&copy; 2026 OfferKart. All Rights Reserved.</p>
      </div>
    </footer>
  );
}
