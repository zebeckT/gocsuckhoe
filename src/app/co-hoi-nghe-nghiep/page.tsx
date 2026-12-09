'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { JOB_POSTINGS } from '@/data/careers';

export default function CoHoiNgheNghiepPage() {
  const [selectedLocation, setSelectedLocation] = useState('all');
  const [selectedDepartment, setSelectedDepartment] = useState('all');

  const locations = Array.from(new Set(JOB_POSTINGS.map((j) => j.location)));
  const departments = Array.from(new Set(JOB_POSTINGS.map((j) => j.department)));

  const filteredJobs = JOB_POSTINGS.filter((job) => {
    const matchLoc = selectedLocation === 'all' || job.location === selectedLocation;
    const matchDept = selectedDepartment === 'all' || job.department === selectedDepartment;
    return matchLoc && matchDept;
  });

  return (
    <main>
      <section
        id="co-hoi-nghe-nghiep"
        className="section_bg_content section_bg_content-right archive"
      >
        <div className="container">
          <div className="content">
            <h1 className="title">Cơ hội nghề nghiệp</h1>
            <p>
              Chúng tôi hiểu rằng để thành công, bạn muốn làm việc tại những công ty có môi trường
              làm việc thân thiện, với những cơ hội thăng tiến. Tại XNK Trung ương 29, chúng tôi trao quyền
              cho bạn, hỗ trợ bạn trên con đường phát triển sự nghiệp của mình. Chúng tôi luôn cam
              kết tạo mọi điều kiện thuận lợi nhất giúp bạn đạt được mục tiêu nghề nghiệp, phát huy
              năng lực, khẳng định bản thân, hiện thực hóa những ước mơ, hoài bão.
            </p>
          </div>
        </div>
      </section>

      <section className="section_tuyendung">
        <div className="container">
          <h2 className="title_tuyendung">
            <span>Các vị trí tuyển dụng</span>
          </h2>

          <div className="filter_tuyendung">
            <form onSubmit={(e) => e.preventDefault()}>
              <div className="form_group">
                <label htmlFor="filter-dept">Khối / Phòng ban</label>
                <select
                  id="filter-dept"
                  value={selectedDepartment}
                  onChange={(e) => setSelectedDepartment(e.target.value)}
                >
                  <option value="all">Tất cả phòng ban</option>
                  {departments.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </div>
              <div className="form_group">
                <label htmlFor="filter-loc">Địa điểm làm việc</label>
                <select
                  id="filter-loc"
                  value={selectedLocation}
                  onChange={(e) => setSelectedLocation(e.target.value)}
                >
                  <option value="all">Tất cả địa điểm</option>
                  {locations.map((loc) => (
                    <option key={loc} value={loc}>
                      {loc}
                    </option>
                  ))}
                </select>
              </div>
            </form>
          </div>

          <div className="list_tuyendung">
            <table>
              <thead>
                <tr>
                  <th>Vị trí tuyển dụng</th>
                  <th style={{ width: '16rem' }}>Nơi làm việc</th>
                  <th style={{ width: '10rem' }}>Số lượng</th>
                  <th style={{ width: '14rem' }}>Ngày hết hạn</th>
                </tr>
              </thead>
              <tbody>
                {filteredJobs.map((job) => (
                  <tr key={job.slug}>
                    <td>
                      <Link href={`/co-hoi-nghe-nghiep/${job.slug}`}>{job.title}</Link>
                    </td>
                    <td>{job.location}</td>
                    <td>{job.quantity}</td>
                    <td>{job.deadline}</td>
                  </tr>
                ))}
                {filteredJobs.length === 0 && (
                  <tr>
                    <td colSpan={4} style={{ textAlign: 'center', padding: '3rem' }}>
                      Hiện chưa có vị trí phù hợp với bộ lọc đã chọn.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </main>
  );
}
