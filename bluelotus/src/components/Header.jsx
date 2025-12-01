import React, { useState } from 'react';
import { Menu, ShoppingCart, X } from 'lucide-react';

const navLinks = [
  { id: 'hero', label: 'Úvod' },
  { id: 'kvalita', label: 'Kvalita' },
  { id: 'nabidka', label: 'Nabídka' },
  { id: 'faq', label: 'FAQ' },
  { id: 'kontakt', label: 'Kontakt' }
];

const Header = ({ cartCount, activeSection, onNavigate, onCartToggle }) => {
  const [open, setOpen] = useState(false);

  const handleNavigate = (id) => {
    onNavigate?.(id);
    setOpen(false);
  };

  return (
    <header className="nav">
      <div className="container nav__inner">
        <button className="brand" onClick={() => handleNavigate('hero')} aria-label="Blue Lotus">
          <span className="brand__main">BLUE</span>
          <span className="brand__accent">LOTUS</span>
        </button>

        <nav className={`nav__links ${open ? 'nav__links--open' : ''}`}>
          {navLinks.map((link) => (
            <button
              key={link.id}
              className={`nav__link ${activeSection === link.id ? 'is-active' : ''}`}
              onClick={() => handleNavigate(link.id)}
            >
              {link.label}
            </button>
          ))}
        </nav>

        <div className="nav__actions">
          <button className="pill pill--ghost desktop-only" onClick={() => handleNavigate('kontakt')}>
            Kontakt
          </button>
          <button className="btn btn--ghost nav__cart" onClick={() => onCartToggle?.()}>
            <ShoppingCart size={18} />
            <span>Košík</span>
            <span className="badge">{cartCount}</span>
          </button>
          <button
            className="nav__menu mobile-only"
            onClick={() => setOpen((prev) => !prev)}
            aria-label="Menu"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
