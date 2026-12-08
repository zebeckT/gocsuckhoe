import React from 'react';
import type { Metadata } from 'next';
import MediaCategoryArchive from '@/components/media/MediaCategoryArchive';

export const metadata: Metadata = {
  title: 'Chiến dịch quảng cáo - Dược Hoa Linh',
};

export default function ChienDichQuangCaoPage() {
  return <MediaCategoryArchive categorySlug="chien-dich-quang-cao" />;
}
