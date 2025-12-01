import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const FAQSection = ({ items }) => {
  const [open, setOpen] = useState(items[0]?.question);

  return (
    <section className="section" id="faq">
      <div className="container">
        <div className="section__header">
          <p className="section__kicker">FAQ</p>
          <h2 className="section__title">Časté dotazy</h2>
          <p className="section__description">
            Pokud nenajdete odpověď, napište nám. Rádi upřesníme dostupnost, původ i doporučené skladování.
          </p>
        </div>

        <div className="faq-list">
          {items.map((item) => {
            const isOpen = open === item.question;
            return (
              <article
                key={item.question}
                className={`faq-item ${isOpen ? 'is-open' : ''}`}
                onClick={() => setOpen(isOpen ? null : item.question)}
              >
                <div className="faq-item__header">
                  <h3>{item.question}</h3>
                  <ChevronDown size={18} className={isOpen ? 'rotate' : ''} />
                </div>
                {isOpen && <p className="faq-item__answer">{item.answer}</p>}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
