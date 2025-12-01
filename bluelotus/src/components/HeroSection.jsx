import React from 'react';
import { ArrowRight, CheckCircle } from 'lucide-react';
import { getTone } from '../theme/palette';

const HeroSection = ({ content, spotlights, onPrimary, onSecondary }) => {
  return (
    <section className="section hero" id="hero">
      <div className="container hero__inner">
        <div className="hero__copy">
          <div className="pill">{content.accent}</div>
          <h1 className="hero__title">{content.title}</h1>
          <p className="hero__strap">{content.strapline}</p>
          <p className="hero__lead">{content.description}</p>

          <div className="hero__cta">
            <button className="btn btn--primary" onClick={onPrimary}>
              {content.primaryCta}
              <ArrowRight size={16} />
            </button>
            <button className="btn btn--ghost" onClick={onSecondary}>
              {content.secondaryCta}
            </button>
          </div>

          <div className="hero__stats">
            {content.stats.map((item) => (
              <div key={item.label} className="stat">
                <p className="stat__value">{item.value}</p>
                <p className="stat__label">{item.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="hero__panel glass-card">
          <p className="hero__helper">
            <CheckCircle size={16} />
            {content.helper}
          </p>
          <div className="spotlight-grid">
            {spotlights.map((card) => {
              const tone = getTone(card.tone);
              return (
                <article
                  key={card.title}
                  className="spotlight-card"
                  style={{
                    '--tone-surface': tone.surface,
                    '--tone-stroke': tone.stroke,
                    '--tone-text': tone.text,
                    '--tone-gradient': tone.gradient,
                    '--tone-glow': tone.glow
                  }}
                >
                  <div className="spotlight-card__badge" aria-hidden>
                    <span>{card.tone}</span>
                  </div>
                  <h3>{card.title}</h3>
                  <p>{card.copy}</p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
