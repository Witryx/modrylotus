import React from 'react';
import { Package, Shield, Sparkles } from 'lucide-react';
import { getTone } from '../theme/palette';

const iconMap = {
  package: Package,
  shield: Shield,
  sparkles: Sparkles
};

const Highlights = ({ items }) => {
  return (
    <section className="section" id="kvalita">
      <div className="container">
        <div className="section__header">
          <p className="section__kicker">Co dostanete</p>
          <h2 className="section__title">Kvalita, která je vidět i cítit</h2>
          <p className="section__description">
            Každou dávku evidujeme, ručně třídíme a balíme v ČR. Žádné příměsi, jen poctivě sušené květy.
          </p>
        </div>

        <div className="quality-grid">
          {items.map((item) => {
            const Icon = iconMap[item.icon] || Shield;
            const tone = getTone(item.tone);
            return (
              <article
                key={item.title}
                className="quality-card"
                style={{
                  '--tone-surface': tone.surface,
                  '--tone-stroke': tone.stroke,
                  '--tone-text': tone.text,
                  '--tone-gradient': tone.gradient,
                  '--tone-glow': tone.glow
                }}
              >
                <div className="quality-card__icon">
                  <Icon size={18} />
                </div>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Highlights;
