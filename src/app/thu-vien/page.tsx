import React from 'react';
import type { Metadata } from 'next';
import MediaCategoryArchive from '@/components/media/MediaCategoryArchive';

export const metadata: Metadata = {
  title: 'Thư viện - XNK Trung ương 29',
};

export default function ThuVienPage() {
  return <MediaCategoryArchive categorySlug="thu-vien" />;
}
