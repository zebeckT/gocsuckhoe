import React from 'react';
import type { Metadata } from 'next';
import MediaCategoryArchive from '@/components/media/MediaCategoryArchive';

export const metadata: Metadata = {
  title: 'Tin tức - Sự kiện - Dược Hoa Linh',
};

export default function TinTucSuKienPage() {
  return <MediaCategoryArchive categorySlug="tin-tuc-su-kien" />;
}
