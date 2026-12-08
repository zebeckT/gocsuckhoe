'use client';

import React, { useState } from 'react';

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
                Cảm ơn bạn đã quan tâm đến Dược phẩm Hoa Linh! Bạn có thể liên hệ với chúng tôi qua
                Hotline hoặc các thông tin về Công ty được cung cấp phía dưới. Chúng tôi luôn sẵn
                sàng lắng nghe bạn.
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
          <div className="contact_hotline">
            <a href="tel:1900571255" className="hotline_number">
              <span>Hotline</span>
              <strong>1900.57.1255</strong>
            </a>
          </div>

          <div className="contact_group">
            <div className="address group">
              <div className="inn">
                <p style={{ marginBottom: '1rem' }}>
                  <b>Địa chỉ công ty</b>
                </p>
                <div className="company_name">CÔNG TY CỔ PHẦN DƯỢC PHẨM HOA LINH</div>
                <ul>
                  <li>
                    <b>Địa chỉ:</b> 56 Trương Công Giai, Phường Cầu Giấy, Thành phố Hà Nội.
                  </li>
                  <li>
                    <b>Điện thoại:</b> (8424) 37676986 – 37556477 – 37557601
                  </li>
                  <li>
                    <b>Hotline:</b> 1900.57.1255
                  </li>
                  <li>
                    <b>Fax:</b> (8424) 37556478
                  </li>
                </ul>

                <div className="brands">
                  <div className="brand">
                    <div className="brand_name">CÔNG TY TNHH MTV DƯỢC PHẨM HOA LINH MIỀN NAM</div>
                    <ul>
                      <li>
                        <b>Địa chỉ:</b> 18 Nguyễn Thế Lộc, Phường Bảy Hiền, TP Hồ Chí Minh.
                      </li>
                      <li>
                        <b>Điện thoại:</b> (028) 3811 3865
                      </li>
                      <li>
                        <b>Fax:</b> (028) 3811 9029
                      </li>
                    </ul>
                  </div>

                  <div className="brand">
                    <div className="brand_name">CÔNG TY TNHH MTV DƯỢC PHẨM HOA LINH MIỀN TRUNG</div>
                    <ul>
                      <li>
                        <b>Địa chỉ:</b> 308 Nguyễn Phước Lan, Phường Hòa Xuân, TP Đà Nẵng.
                      </li>
                      <li>
                        <b>Điện thoại:</b> (023) 6367 6766
                      </li>
                      <li>
                        <b>Fax:</b> (023) 6367 6755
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
                      sóc khách hàng Dược phẩm Hoa Linh. Chúng tôi sẽ phản hồi trong vòng 48 giờ làm
                      việc.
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
