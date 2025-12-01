import React from 'react';
import { ShoppingCart, Trash2, X } from 'lucide-react';

const CartDrawer = ({ open, items, onClose, onRemove, onClear, total }) => {
  if (!open) return null;

  return (
    <div className="cart-overlay" onClick={onClose}>
      <aside className="cart-drawer glass-card" onClick={(event) => event.stopPropagation()}>
        <header className="cart-drawer__header">
          <div>
            <p className="section__kicker">Košík</p>
            <h3>{items.length ? 'Vybrané produkty' : 'Košík je prázdný'}</h3>
          </div>
          <button className="icon-btn" onClick={onClose} aria-label="Zavřít košík">
            <X size={18} />
          </button>
        </header>

        <div className="cart-drawer__content">
          {!items.length && (
            <div className="cart-empty">
              <ShoppingCart size={32} />
              <p>Přidejte produkt z nabídky.</p>
            </div>
          )}

          {items.length > 0 && (
            <div className="cart-list">
              {items.map((item) => (
                <div key={item.id} className="cart-line">
                  <div>
                    <p className="cart-line__name">{item.name}</p>
                    <p className="cart-line__meta">{item.variant}</p>
                  </div>
                  <div className="cart-line__actions">
                    <span className="cart-line__price">{item.price} Kč</span>
                    <button className="icon-btn" onClick={() => onRemove?.(item.id)} aria-label="Odebrat">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <footer className="cart-drawer__footer">
            <div className="cart-total">
              <span>Celkem</span>
              <strong>{total} Kč</strong>
            </div>
            <div className="cart-actions">
              <button className="btn btn--primary" onClick={onClose}>
                Dokončit objednávku
              </button>
              <button className="btn btn--ghost" onClick={onClear}>
                Vyprázdnit
              </button>
            </div>
          </footer>
        )}
      </aside>
    </div>
  );
};

export default CartDrawer;
