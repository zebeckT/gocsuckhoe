import React from 'react';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Breadcrumb from '@/components/layout/Breadcrumb';
import JobApplyActions from '@/components/careers/JobApplyActions';
import { JOB_POSTINGS, getJobBySlug } from '@/data/careers';
import { COMPANY } from '@/data/company';

export function generateStaticParams() {
  return JOB_POSTINGS.map((j) => ({ slug: j.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const job = getJobBySlug(slug);
  return {
    title: job ? `${job.title} - Tuyển dụng XNK Trung ương 29` : 'Tuyển dụng - XNK Trung ương 29',
  };
}

export default async function JobDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const job = getJobBySlug(slug);

  if (!job) {
    notFound();
  }

  return (
    <main>
      <Breadcrumb
        innerClassName="container_tuyendung"
        items={[
          { label: 'Trang chủ', href: '/' },
          { label: 'Tuyển dụng', href: '/co-hoi-nghe-nghiep' },
          { label: job.title },
        ]}
      />

      <section className="section_single_tuyendung">
        <div className="container">
          <div className="container_tuyendung">
            <h1 id="entry-title">{job.title}</h1>
          </div>

          <div className="wrap_tuyendung">
            <div className="container_tuyendung post-content" style={{ marginTop: 0 }}>
              <p>
                <strong>
                  {COMPANY.nameUpper} – Phòng {job.department} cần tuyển: {job.title.toUpperCase()}
                </strong>
              </p>
              <p style={{ marginTop: '1rem' }}>
                <strong>Mức đãi ngộ: {job.salary}</strong> | Số lượng: <strong>{job.quantity}</strong>
              </p>

              <p style={{ marginTop: '2rem' }}>
                <strong>MÔ TẢ CÔNG VIỆC</strong>
              </p>
              <ul>
                {job.description.map((d, idx) => (
                  <li key={idx}>{d}</li>
                ))}
              </ul>

              <p style={{ marginTop: '2rem' }}>
                <strong>YÊU CẦU ỨNG VIÊN</strong>
              </p>
              <ul>
                {job.requirements.map((r, idx) => (
                  <li key={idx}>{r}</li>
                ))}
              </ul>

              <p style={{ marginTop: '2rem' }}>Thời gian làm việc: {job.workTime}</p>
              <p>Địa điểm: {job.workAddress}</p>
              <p>Email nhận hồ sơ: {job.contactEmail}</p>
              <p>Ưu tiên ứng viên nộp hồ sơ sớm.</p>
              <p style={{ marginTop: '1rem' }}>
                <strong>Hạn nộp hồ sơ: {job.deadline}</strong>
              </p>
            </div>
          </div>

          <JobApplyActions job={job} />
        </div>
      </section>
    </main>
  );
}
