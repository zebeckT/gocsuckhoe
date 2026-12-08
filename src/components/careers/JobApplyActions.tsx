'use client';

import React from 'react';
import Link from 'next/link';
import { useUI } from '@/context/UIContext';
import { JobPosting } from '@/types';

export default function JobApplyActions({ job }: { job: JobPosting }) {
  const { openApplyModal } = useUI();

  if (!job.isOpen) {
    return (
      <div className="text-center">
        <p style={{ marginBottom: '1.5rem' }}>Đã hết thời gian tuyển dụng!</p>
        <Link href="/co-hoi-nghe-nghiep" className="btn">
          <span>Tìm hiểu những vị trí khác</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="text-center" style={{ display: 'flex', justifyContent: 'center', gap: '2rem', flexWrap: 'wrap' }}>
      <button
        type="button"
        className="btn btn_ungtuyen"
        style={{ border: 'none', cursor: 'pointer', fontSize: '1.6rem', fontFamily: 'inherit' }}
        onClick={() => openApplyModal(job.title)}
      >
        <span>Ứng tuyển ngay</span>
      </button>
      <Link href="/co-hoi-nghe-nghiep" className="btn" style={{ backgroundColor: '#00a551', lineHeight: '4.4rem' }}>
        <span>Xem vị trí khác</span>
      </Link>
    </div>
  );
}
