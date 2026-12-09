import React from 'react';
import type { Metadata } from 'next';
import MediaCategoryArchive from '@/components/media/MediaCategoryArchive';

export const metadata: Metadata = {
  title: 'Chiến dịch quảng cáo - XNK Trung ương 29',
};

export default function ChienDichQuangCaoPage() {
  return <MediaCategoryArchive categorySlug="chien-dich-quang-cao" />;
}
