import React from 'react';
import ProductCard from './ProductCard';

const ProductGrid = ({ products, onAdd }) => {
  return (
    <section className="section" id="nabidka">
      <div className="container">
        <div className="section__header">
          <p className="section__kicker">Nabídka</p>
          <h2 className="section__title">Vyberte si ideální balení</h2>
          <p className="section__description">
            Všechny varianty pocházejí ze stejné sklizně. Liší se pouze velikostí balení, kvalita zůstává.
          </p>
        </div>

        <div className="products-grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} onAdd={onAdd} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductGrid;
