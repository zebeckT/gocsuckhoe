import React from 'react';
import type { Metadata } from 'next';
import Breadcrumb from '@/components/layout/Breadcrumb';
import ProductShelfGrid from '@/components/products/ProductShelfGrid';
import { PRODUCT_CATEGORIES, getProductsByCategory } from '@/data/products';

export const metadata: Metadata = {
  title: 'Dược phẩm - XNK Trung ương 29',
};

export default function DuocPhamPage() {
  const cat = PRODUCT_CATEGORIES['duoc-pham'];
  const products = getProductsByCategory('duoc-pham');

  return (
    <main>
      <section className="product_cat_section" id="duoc-pham">
        <div className="product_cat_content">
          <div className="container">
            <div className="product_cat_desc">
              <h2>
                <span>{cat.name}</span>
                <span className="en">{cat.englishName}</span>
              </h2>
              <div className="description">
                <p>{cat.description}</p>
              </div>
            </div>
          </div>
        </div>

        <Breadcrumb
          items={[
            { label: 'Trang chủ', href: '/' },
            { label: 'Sản phẩm', href: '/san-pham' },
            { label: 'Dược phẩm' },
          ]}
        />

        <div className="product_cat_wrap">
          <div className="container">
            <ProductShelfGrid products={products} />
          </div>
        </div>
      </section>
    </main>
  );
}
