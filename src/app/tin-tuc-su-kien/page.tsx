import React from 'react';
import type { Metadata } from 'next';
import MediaCategoryArchive from '@/components/media/MediaCategoryArchive';

export const metadata: Metadata = {
  title: 'Tin tức - Sự kiện - XNK Trung ương 29',
};

export default function TinTucSuKienPage() {
  return <MediaCategoryArchive categorySlug="tin-tuc-su-kien" />;
}
