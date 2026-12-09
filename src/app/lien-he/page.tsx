'use client';

import React, { useState } from 'react';
import { COMPANY } from '@/data/company';

export default function LienHePage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !phone.trim()) {
      setError('Vui lòng nhập đầy đủ Họ và tên*, Email* và Điện thoại*.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <main id="lien-he">
      <section className="main">
        <div className="container">
          <div className="content">
            <h1>Liên hệ</h1>
            <div className="detail">
              <p>
                Cảm ơn bạn đã quan tâm đến <strong>{COMPANY.name}</strong>! Bạn có thể liên hệ với
                chúng tôi qua email, biểu mẫu liên hệ hoặc thông tin trụ sở chính thức được cung cấp phía dưới. Chúng
                tôi luôn sẵn sàng lắng nghe và hợp tác cùng Quý khách hàng, đối tác.
              </p>
            </div>
            <p>
              <a href="#contact-form" className="btn btn_more btn_contact">
                Liên hệ với chúng tôi
              </a>
            </p>
          </div>
        </div>
      </section>

      <section id="contact">
        <div className="container">
          {COMPANY.hotlineDisplay && (
            <div className="contact_hotline">
              <a href={`tel:${COMPANY.hotlineTel}`} className="hotline_number">
                <span>Hotline</span>
                <strong>{COMPANY.hotlineDisplay}</strong>
              </a>
            </div>
          )}

          <div className="contact_group">
            <div className="address group">
              <div className="inn">
                <p style={{ marginBottom: '1rem' }}>
                  <b>Thông tin doanh nghiệp</b>
                </p>
                <div className="company_name">{COMPANY.nameUpper}</div>
                <ul>
                  <li>
                    <b>Tên quốc tế:</b> {COMPANY.englishName}
                  </li>
                  <li>
                    <b>Mã số thuế:</b> {COMPANY.taxCode}
                  </li>
                  <li>
                    <b>Người đại diện pháp luật:</b> {COMPANY.legalRepresentative}
                  </li>
                  <li>
                    <b>Địa chỉ trụ sở:</b> {COMPANY.address}
                  </li>
                  <li>
                    <b>Ngày hoạt động:</b> {COMPANY.foundedDate} (Tình trạng: Đang hoạt động)
                  </li>
                  {COMPANY.hotlineDisplay && (
                    <li>
                      <b>Hotline:</b> {COMPANY.hotlineDisplay}
                    </li>
                  )}
                  <li>
                    <b>Email:</b> {COMPANY.email}
                  </li>
                </ul>

                <div className="brands">
                  <div className="brand">
                    <div className="brand_name">THÔNG TIN ĐĂNG KÝ KINH DOANH</div>
                    <ul>
                      <li>
                        <b>Số GCN ĐKDN / MST:</b> {COMPANY.taxCode}
                      </li>
                      <li>
                        <b>Cơ quan cấp:</b> {COMPANY.issuer}
                      </li>
                      <li>
                        <b>Loại hình pháp lý:</b> Công ty cổ phần ngoài NN
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <div className="form group" id="contact-form">
              <div className="inn">
                <div className="contact_form_title">Liên hệ với chúng tôi</div>
                <p>
                  Vui lòng để lại lời nhắn/câu hỏi tại đây, chúng tôi sẽ trả lời bạn trong vòng 48
                  giờ (trừ thứ 7, CN và ngày lễ). Cảm ơn bạn!
                </p>

                <div className="contact_form">
                  {submitted ? (
                    <div className="form_feedback_success">
                      Cảm ơn <strong>{name}</strong>! Lời nhắn của bạn đã được gửi tới bộ phận Chăm
                      sóc khách hàng <strong>{COMPANY.name}</strong>. Chúng tôi sẽ phản hồi trong
                      vòng 48 giờ làm việc.
                    </div>
                  ) : (
                    <div className="wpcf7">
                      <form className="wpcf7-form" onSubmit={handleSubmit} noValidate>
                        <p>
                          <label>Họ và tên*</label>
                          <br />
                          <span className="wpcf7-form-control-wrap">
                            <input
                              type="text"
                              className="wpcf7-form-control"
                              value={name}
                              onChange={(e) => setName(e.target.value)}
                              required
                            />
                          </span>
                        </p>
                        <p>
                          <label>Email*</label>
                          <br />
                          <span className="wpcf7-form-control-wrap">
                            <input
                              type="email"
                              className="wpcf7-form-control"
                              value={email}
                              onChange={(e) => setEmail(e.target.value)}
                              required
                            />
                          </span>
                        </p>
                        <p>
                          <label>Điện thoại*</label>
                          <br />
                          <span className="wpcf7-form-control-wrap">
                            <input
                              type="tel"
                              className="wpcf7-form-control"
                              value={phone}
                              onChange={(e) => setPhone(e.target.value)}
                              required
                            />
                          </span>
                        </p>
                        <p>
                          <label>Nội dung</label>
                          <br />
                          <span className="wpcf7-form-control-wrap">
                            <textarea
                              className="wpcf7-form-control"
                              rows={6}
                              value={message}
                              onChange={(e) => setMessage(e.target.value)}
                            />
                          </span>
                        </p>
                        {error && <div className="form_feedback_error">{error}</div>}
                        <p>
                          <input
                            className="wpcf7-form-control wpcf7-submit"
                            type="submit"
                            value="Gửi đi"
                          />
                        </p>
                      </form>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
