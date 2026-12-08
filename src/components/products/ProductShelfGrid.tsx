import React from 'react';
import Link from 'next/link';
import { Product } from '@/types';

function chunkProducts(items: Product[], size = 4): Product[][] {
  const chunks: Product[][] = [];
  for (let i = 0; i < items.length; i += size) {
    chunks.push(items.slice(i, i + size));
  }
  return chunks;
}

export default function ProductShelfGrid({ products }: { products: Product[] }) {
  const rows = chunkProducts(products, 4);

  return (
    <>
      {rows.map((row, rowIdx) => (
        <div key={rowIdx} className="products">
          {row.map((product) => (
            <div key={product.slug} className="product-item">
              <Link
                className="inner"
                href={`/san-pham/${product.slug}`}
                title={product.fullTitle}
              >
                <h2 className="name">
                  <span>{product.prefix}</span>
                  <strong>{product.name}</strong>
                </h2>
                <div className="image">
                  <img src={product.image} alt={product.fullTitle} />
                </div>
                <div className="detail">
                  <p>{product.shortDesc}</p>
                </div>
                <div className="quycach">
                  {product.specs.map((spec, idx) => (
                    <span key={idx}>{spec}</span>
                  ))}
                </div>
              </Link>
            </div>
          ))}
        </div>
      ))}
    </>
  );
}
