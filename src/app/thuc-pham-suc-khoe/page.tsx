import React from 'react';
import type { Metadata } from 'next';
import Breadcrumb from '@/components/layout/Breadcrumb';
import ProductShelfGrid from '@/components/products/ProductShelfGrid';
import { PRODUCT_CATEGORIES, getProductsByCategory } from '@/data/products';

export const metadata: Metadata = {
  title: 'Thực phẩm sức khoẻ - XNK Trung ương 29',
};

export default function ThucPhamSucKhoePage() {
  const cat = PRODUCT_CATEGORIES['thuc-pham-suc-khoe'];
  const products = getProductsByCategory('thuc-pham-suc-khoe');

  return (
    <main>
      <section className="product_cat_section" id="thuc-pham-suc-khoe">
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
            { label: 'Thực phẩm sức khoẻ' },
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
