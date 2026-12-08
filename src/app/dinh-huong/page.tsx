import React from 'react';
import type { Metadata } from 'next';
import DinhHuongContent from '@/components/sustainability/DinhHuongContent';

export const metadata: Metadata = {
  title: 'Định hướng Phát triển bền vững - Dược Hoa Linh',
};

export default function DinhHuongPage() {
  return <DinhHuongContent />;
}
