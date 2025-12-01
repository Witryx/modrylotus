import React, { useEffect, useMemo, useState } from 'react';
import { ShoppingCart, Trash2, X, Plus, Minus } from 'lucide-react';

const initialForm = { name: '', email: '', phone: '', address: '', note: '' };

const deliveryOptions = [
  { id: 'zasilkovna', label: 'Zásilkovna', description: 'Výdejní místa po celé ČR' },
  { id: 'kuryr', label: 'Kurýr', description: 'Doručení na adresu, obvykle 1–2 dny' },
  { id: 'osobne', label: 'Osobně', description: 'Praha (dle domluvy)' }
];

const paymentOptions = [
  { id: 'dobirka', label: 'Dobírka', description: 'Platba u převzetí' },
  { id: 'prevod', label: 'Bankovní převod', description: 'Pokyny po potvrzení objednávky' }
];

const CartDrawer = ({
  open,
  items,
  onClose,
  onRemove,
  onClear,
  onQuantity,
  onOrderSubmit,
  total
}) => {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [response, setResponse] = useState('');
  const [step, setStep] = useState('review');
  const [delivery, setDelivery] = useState(deliveryOptions[0].id);
  const [payment, setPayment] = useState(paymentOptions[0].id);

  const itemCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  useEffect(() => {
    if (!items.length) {
      setStep('review');
    }
  }, [items.length]);

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Jméno je povinné.';
    if (!form.email.trim()) nextErrors.email = 'E-mail je povinný.';
    else if (!/\S+@\S+\.\S+/.test(form.email)) nextErrors.email = 'Neplatný e-mail.';
    if (!form.address.trim()) nextErrors.address = 'Adresa je povinná.';
    if (!delivery) nextErrors.delivery = 'Vyberte způsob doručení.';
    if (!payment) nextErrors.payment = 'Vyberte způsob platby.';
    return nextErrors;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setResponse('');

    if (!items.length) {
      setErrors({ form: 'Košík je prázdný.' });
      return;
    }

    const validation = validate();
    if (Object.keys(validation).length) {
      setErrors(validation);
      return;
    }

    setStatus('loading');
    setErrors({});

    try {
      const result = await onOrderSubmit?.({ ...form, delivery, payment });
      if (result?.ok) {
        setResponse(result.message || 'Objednávka vytvořena.');
        setForm(initialForm);
      } else {
        setErrors({ form: result?.message || 'Nepodařilo se odeslat.' });
      }
    } catch (error) {
      setErrors({ form: error.message || 'Nepodařilo se odeslat.' });
    } finally {
      setStatus('idle');
    }
  };

  if (!open) return null;

  return (
    <div className="cart-overlay" onClick={onClose}>
      <aside className="cart-drawer cart-drawer--wide glass-card" onClick={(event) => event.stopPropagation()}>
        <header className="cart-drawer__header">
          <div>
            <p className="section__kicker">Košík</p>
            <h3>{items.length ? 'Vybrané produkty' : 'Košík je prázdný'}</h3>
            {items.length > 0 && <p className="cart-line__meta">{itemCount} ks</p>}
          </div>
          <button className="icon-btn" onClick={onClose} aria-label="Zavřít košík">
            <X size={18} />
          </button>
        </header>

        {step === 'review' && (
          <div className={`cart-drawer__body ${!items.length ? 'cart-drawer__body--empty' : ''}`}>
            <div className="cart-drawer__column cart-drawer__column--items">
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
                      <div className="cart-line__main">
                        <div>
                          <p className="cart-line__name">{item.name}</p>
                          <p className="cart-line__meta">{item.variant}</p>
                        </div>
                        <div className="quantity">
                          <button
                            className="icon-btn icon-btn--ghost"
                            onClick={() => onQuantity?.(item.id, -1)}
                            aria-label="Odebrat kus"
                          >
                            <Minus size={14} />
                          </button>
                          <span className="quantity__value">{item.quantity}</span>
                          <button
                            className="icon-btn icon-btn--ghost"
                            onClick={() => onQuantity?.(item.id, 1)}
                            aria-label="Přidat kus"
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                      </div>
                      <div className="cart-line__actions">
                        <span className="cart-line__price">{item.price * item.quantity} Kč</span>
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
              <div className="cart-drawer__column cart-drawer__column--checkout">
                <div className="cart-total cart-total--split">
                  <div>
                    <span>Souhrn</span>
                    <p className="cart-line__meta">{itemCount} ks</p>
                  </div>
                  <strong>{total} Kč</strong>
                </div>

                <div className="cart-actions">
                  <button className="btn btn--primary" type="button" onClick={() => setStep('checkout')}>
                    Dokončit nákup
                  </button>
                  <button className="btn btn--ghost" type="button" onClick={onClear}>
                    Vyprázdnit
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {step === 'checkout' && items.length > 0 && (
          <div className="cart-drawer__body cart-drawer__body--form">
            <div className="cart-drawer__column cart-drawer__column--form">
              <div className="cart-total cart-total--split">
                <div>
                  <span>Celkem</span>
                  <p className="cart-line__meta">{itemCount} ks</p>
                </div>
                <strong>{total} Kč</strong>
              </div>

              <div className="choice-group">
                <p className="choice-group__title">Způsob doručení</p>
                <div className="choice-grid">
                  {deliveryOptions.map((option) => (
                    <button
                      key={option.id}
                      type="button"
                      className={`choice-card ${delivery === option.id ? 'is-active' : ''}`}
                      onClick={() => setDelivery(option.id)}
                    >
                      <div className="choice-card__header">
                        <span>{option.label}</span>
                      </div>
                      <p>{option.description}</p>
                    </button>
                  ))}
                </div>
                {errors.delivery && <span className="form-error">{errors.delivery}</span>}
              </div>

              <div className="choice-group">
                <p className="choice-group__title">Způsob platby</p>
                <div className="choice-grid">
                  {paymentOptions.map((option) => (
                    <button
                      key={option.id}
                      type="button"
                      className={`choice-card ${payment === option.id ? 'is-active' : ''}`}
                      onClick={() => setPayment(option.id)}
                    >
                      <div className="choice-card__header">
                        <span>{option.label}</span>
                      </div>
                      <p>{option.description}</p>
                    </button>
                  ))}
                </div>
                {errors.payment && <span className="form-error">{errors.payment}</span>}
              </div>

              <form className="checkout-form" onSubmit={handleSubmit}>
                <div className="checkout-grid">
                  <label>
                    Jméno
                    <input
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                      placeholder="Jan Novák"
                    />
                    {errors.name && <span className="form-error">{errors.name}</span>}
                  </label>
                  <label>
                    E-mail
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
                      placeholder="vas@email.cz"
                    />
                    {errors.email && <span className="form-error">{errors.email}</span>}
                  </label>
                </div>

                <label>
                  Telefon
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))}
                    placeholder="+420 ..."
                  />
                </label>

                <label>
                  Adresa
                  <textarea
                    rows="2"
                    value={form.address}
                    onChange={(e) => setForm((prev) => ({ ...prev, address: e.target.value }))}
                    placeholder="Ulice 1, Město"
                  />
                  {errors.address && <span className="form-error">{errors.address}</span>}
                </label>

                <label>
                  Poznámka (volitelně)
                  <textarea
                    rows="2"
                    value={form.note}
                    onChange={(e) => setForm((prev) => ({ ...prev, note: e.target.value }))}
                    placeholder="Upřesnění doručení..."
                  />
                </label>

                {errors.form && <p className="form-error">{errors.form}</p>}
                {response && <p className="form-status">{response}</p>}

                <div className="cart-actions">
                  <button className="btn btn--primary" type="submit" disabled={status === 'loading'}>
                    {status === 'loading' ? 'Odesílám...' : 'Odeslat objednávku'}
                  </button>
                  <button className="btn btn--ghost" type="button" onClick={() => setStep('review')}>
                    Zpět do košíku
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
};

export default CartDrawer;
