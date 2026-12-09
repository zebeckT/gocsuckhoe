import React from 'react';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Breadcrumb from '@/components/layout/Breadcrumb';
import ProductDetailClient from '@/components/products/ProductDetailClient';
import {
  PRODUCTS,
  getProductBySlug,
  getProductsByCategory,
} from '@/data/products';

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    return { title: 'Sản phẩm - XNK Trung ương 29' };
  }
  return {
    title: `${product.fullTitle} - XNK Trung ương 29`,
    description: product.shortDesc,
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = getProductsByCategory(product.category).filter(
    (p) => p.slug !== product.slug
  );

  return (
    <main>
      <Breadcrumb
        items={[
          { label: 'Trang chủ', href: '/' },
          { label: 'Sản phẩm', href: '/san-pham' },
          { label: product.categoryName, href: `/${product.category}` },
          { label: product.fullTitle },
        ]}
      />
      <ProductDetailClient product={product} relatedProducts={relatedProducts} />
    </main>
  );
}
