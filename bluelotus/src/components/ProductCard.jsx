import React, { useMemo, useState } from 'react';
import { ShoppingCart } from 'lucide-react';
import { getTone } from '../theme/palette';

const ProductCard = ({ product, onAdd }) => {
  const [selected, setSelected] = useState(product.variants[0]?.id);
  const tone = getTone(product.tone);

  const currentVariant = useMemo(
    () => product.variants.find((variant) => variant.id === selected) || product.variants[0],
    [product.variants, selected]
  );

  return (
    <article
      className="product-card glass-card"
      style={{
        '--tone-surface': tone.surface,
        '--tone-stroke': tone.stroke,
        '--tone-text': tone.text,
        '--tone-gradient': tone.gradient,
        '--tone-glow': tone.glow
      }}
    >
      {product.image && (
        <div className="product-card__media">
          <img src={product.image} alt={product.imageAlt || product.name} loading="lazy" />
        </div>
      )}

      <div className="product-card__header">
        <div className="pill pill--tone">{product.name}</div>
        <p className="product-card__description">{product.description}</p>
        <div className="product-card__badges">
          {product.badges.map((badge) => (
            <span key={badge} className="badge badge--tone">
              {badge}
            </span>
          ))}
        </div>
      </div>

      <div className="variant-row">
        {product.variants.map((variant) => (
          <button
            key={variant.id}
            className={`chip ${variant.id === selected ? 'chip--active' : ''}`}
            onClick={() => setSelected(variant.id)}
          >
            {variant.label}
          </button>
        ))}
      </div>

      <div className="product-card__footer">
        <div>
          <p className="price">{currentVariant.price} Kč</p>
          <p className="price__note">Cena dle zvoleného balení</p>
        </div>
        <button className="btn btn--dark" onClick={() => onAdd?.(product.id, currentVariant.id)}>
          <ShoppingCart size={16} />
          <span>Přidat</span>
        </button>
      </div>
    </article>
  );
};

export default ProductCard;
