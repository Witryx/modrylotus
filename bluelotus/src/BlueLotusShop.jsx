import React, { useEffect, useMemo, useState } from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import Highlights from './components/Highlights';
import ProductGrid from './components/ProductGrid';
import FAQSection from './components/FAQSection';
import ContactSection from './components/ContactSection';
import CartDrawer from './components/CartDrawer';
import Toast from './components/Toast';
import Footer from './components/Footer';
import {
  assurancePoints,
  contactDetails,
  faqItems,
  heroContent,
  productList,
  spotlightCards
} from './data/shopContent';
import { submitContact } from './services/contactService';

const sectionOrder = ['hero', 'kvalita', 'nabidka', 'faq', 'kontakt'];

const BlueLotusShop = () => {
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [toast, setToast] = useState('');
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      const current = sectionOrder.find((id) => {
        const el = document.getElementById(id);
        if (!el) return false;
        const rect = el.getBoundingClientRect();
        return rect.top <= 120 && rect.bottom >= 120;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(''), 2600);
    return () => clearTimeout(timer);
  }, [toast]);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    const y = el.getBoundingClientRect().top + window.scrollY - 70;
    window.scrollTo({ top: y, behavior: 'smooth' });
  };

  const addToCart = (productId, variantId) => {
    const product = productList.find((item) => item.id === productId);
    const variant = product?.variants.find((item) => item.id === variantId);
    if (!product || !variant) return;

    const line = {
      id: `${productId}-${variantId}-${Date.now()}`,
      name: product.name,
      variant: variant.label,
      price: variant.price
    };

    setCart((prev) => [...prev, line]);
    setCartOpen(true);
    setToast(`${product.name} (${variant.label}) přidán do košíku.`);
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const clearCart = () => {
    setCart([]);
    setToast('Košík byl vyprázdněn.');
  };

  const handleContactSubmit = async (payload) => {
    try {
      const message = await submitContact(payload);
      setToast(message);
      return { ok: true, message };
    } catch (error) {
      const message = error?.message || 'Odeslání se nepodařilo, zkuste to znovu.';
      setToast(message);
      return { ok: false, message };
    }
  };

  const total = useMemo(() => cart.reduce((sum, item) => sum + item.price, 0), [cart]);

  return (
    <div className="page-shell">
      <Header
        cartCount={cart.length}
        activeSection={activeSection}
        onNavigate={scrollToSection}
        onCartToggle={() => setCartOpen(true)}
      />

      <main className="content">
        <HeroSection
          content={heroContent}
          spotlights={spotlightCards}
          onPrimary={() => scrollToSection('nabidka')}
          onSecondary={() => scrollToSection('kontakt')}
        />

        <Highlights items={assurancePoints} />

        <ProductGrid products={productList} onAdd={addToCart} />

        <FAQSection items={faqItems} />

        <ContactSection details={contactDetails} onSubmit={handleContactSubmit} />
      </main>

      <Footer />

      <CartDrawer
        open={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onRemove={removeFromCart}
        onClear={clearCart}
        total={total}
      />

      <Toast message={toast} />
    </div>
  );
};

export default BlueLotusShop;
