'use client';

import React, { useEffect, useRef, useState } from 'react';
import Breadcrumb from '@/components/layout/Breadcrumb';
import ProductShelfGrid from '@/components/products/ProductShelfGrid';
import {
  COSMECEUTCIAL_TABS,
  PRODUCT_CATEGORIES,
  getProductsByCategory,
} from '@/data/products';
import { CosmeceuticalSubCategory } from '@/types';

export default function DuocMyPhamPage() {
  const cat = PRODUCT_CATEGORIES['duoc-my-pham-va-lam-dep'];
  const allProducts = getProductsByCategory('duoc-my-pham-va-lam-dep');

  const [activeSubTab, setActiveSubTab] = useState<CosmeceuticalSubCategory>('cham-soc-co-the');
  const [isSticky, setIsSticky] = useState(false);
  const tabAnchorRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onScroll = () => {
      if (!tabAnchorRef.current) return;
      const rect = tabAnchorRef.current.getBoundingClientRect();
      setIsSticky(rect.top <= 92);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const filteredProducts = allProducts.filter((p) => p.subCategory === activeSubTab);

  return (
    <main>
      <section className="product_cat_section" id="duoc-my-pham-va-lam-dep">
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
            { label: 'Dược mỹ phẩm & Làm đẹp' },
          ]}
        />

        <div className="product_cat_wrap">
          <div ref={tabAnchorRef} />
          <div
            id="product_cat_tab"
            className={isSticky ? 'sticky' : ''}
            style={isSticky ? { top: '8.8rem' } : undefined}
          >
            <div className="container">
              <div className="scroll_wrap tab_group">
                <div className="scroll_content">
                  <div className="tabs tabs-product_cat">
                    {COSMECEUTCIAL_TABS.map((tab) => (
                      <a
                        key={tab.id}
                        href={`#${tab.id}`}
                        className={activeSubTab === tab.id ? 'active' : ''}
                        onClick={(e) => {
                          e.preventDefault();
                          setActiveSubTab(tab.id);
                          if (tabAnchorRef.current) {
                            const y =
                              tabAnchorRef.current.getBoundingClientRect().top +
                              window.scrollY -
                              110;
                            window.scrollTo({ top: y, behavior: 'smooth' });
                          }
                        }}
                      >
                        {tab.label}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="container">
            <div className="tabs-wrap" id="product_cat">
              <div className="tab-content active">
                <ProductShelfGrid products={filteredProducts} />
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
