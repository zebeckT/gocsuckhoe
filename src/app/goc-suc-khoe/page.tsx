import React from 'react';
import type { Metadata } from 'next';
import MediaCategoryArchive from '@/components/media/MediaCategoryArchive';

export const metadata: Metadata = {
  title: 'Góc Sức Khỏe - Dược Hoa Linh',
};

export default function GocSucKhoePage() {
  return <MediaCategoryArchive categorySlug="goc-suc-khoe" />;
}
