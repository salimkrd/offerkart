import { useEffect, useState } from 'react';
import { brand, links, navLinks } from '../data/siteData.js';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    document.body.classList.toggle('menu-open', isOpen);
    return () => document.body.classList.remove('menu-open');
  }, [isOpen]);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a className="brand-link" href="#home" aria-label="OfferKart home" onClick={closeMenu}>
          <img src={brand.logo} alt="OfferKart logo" />
        </a>

        <button
          className={`menu-toggle ${isOpen ? 'is-open' : ''}`}
          type="button"
          aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((current) => !current)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={`main-nav ${isOpen ? 'is-open' : ''}`} aria-label="Primary navigation">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} onClick={closeMenu}>
              {link.label}
            </a>
          ))}
          <a
            className="btn btn-primary nav-cta"
            href={links.whatsapp}
            target="_blank"
            rel="noreferrer"
            onClick={closeMenu}
          >
            Join WhatsApp Group
          </a>
        </nav>
      </div>
    </header>
  );
}
