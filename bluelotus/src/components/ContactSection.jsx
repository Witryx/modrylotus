import React, { useState } from 'react';
import { Mail, Phone } from 'lucide-react';

const ContactSection = ({ details, onSubmit }) => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [responseMessage, setResponseMessage] = useState('');

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Jméno je povinné.';
    if (!form.email.trim()) nextErrors.email = 'E-mail je povinný.';
    else if (!/\S+@\S+\.\S+/.test(form.email)) nextErrors.email = 'Neplatný e-mail.';
    if (!form.message.trim()) nextErrors.message = 'Zpráva je povinná.';
    return nextErrors;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setResponseMessage('');

    const validation = validate();
    if (Object.keys(validation).length) {
      setErrors(validation);
      return;
    }

    setErrors({});
    setStatus('loading');

    try {
      const result = (await onSubmit?.(form)) || { ok: true, message: 'Zpráva byla odeslána.' };
      if (result.ok) {
        setResponseMessage(result.message || 'Zpráva byla odeslána.');
        setForm({ name: '', email: '', message: '' });
      } else {
        setErrors({ form: result.message || 'Nepodařilo se odeslat.' });
        setResponseMessage(result.message || '');
      }
    } catch (error) {
      setErrors({ form: error.message || 'Nepodařilo se odeslat.' });
    } finally {
      setStatus('idle');
    }
  };

  return (
    <section className="section" id="kontakt">
      <div className="container contact">
        <div className="contact__info glass-card">
          <p className="section__kicker">Kontakt</p>
          <h2 className="section__title">Napište nám</h2>
          <p className="section__description">
            Ověříme dostupnost, doporučíme balení a pošleme detaily k původu šarže.
          </p>

          <div className="contact__rows">
            <div className="contact__row">
              <Mail size={18} />
              <span>{details.email}</span>
            </div>
            <div className="contact__row">
              <Phone size={18} />
              <span>{details.phone}</span>
            </div>
          </div>

          <ul className="contact__reasons">
            {details.reasons.map((reason) => (
              <li key={reason}>{reason}</li>
            ))}
          </ul>
        </div>

        <form className="contact__form glass-card" onSubmit={handleSubmit}>
          <label>
            Jméno
            <input
              type="text"
              value={form.name}
              onChange={(e) => handleChange('name', e.target.value)}
              placeholder="Jan Novák"
            />
            {errors.name && <span className="form-error">{errors.name}</span>}
          </label>

          <label>
            E-mail
            <input
              type="email"
              value={form.email}
              onChange={(e) => handleChange('email', e.target.value)}
              placeholder="vas@email.cz"
            />
            {errors.email && <span className="form-error">{errors.email}</span>}
          </label>

          <label>
            Zpráva
            <textarea
              rows="4"
              value={form.message}
              onChange={(e) => handleChange('message', e.target.value)}
              placeholder="Zajímá mě dostupnost..."
            />
            {errors.message && <span className="form-error">{errors.message}</span>}
          </label>

          <button type="submit" className="btn btn--primary" disabled={status === 'loading'}>
            {status === 'loading' ? 'Odesílám...' : 'Odeslat'}
          </button>
          {responseMessage && <p className="form-status">{responseMessage}</p>}
          {errors.form && <p className="form-error">{errors.form}</p>}
        </form>
      </div>
    </section>
  );
};

export default ContactSection;
