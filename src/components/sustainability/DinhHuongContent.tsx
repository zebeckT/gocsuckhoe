import React from 'react';
import SustainabilityHero from '@/components/sustainability/SustainabilityHero';
import { SUSTAINABILITY_PILLARS } from '@/data/sustainability';

export default function DinhHuongContent() {
  return (
    <main>
      <SustainabilityHero />

      <section className="content_ptbv" id="phat-trien-ben-vung">
        <div className="tab-content active" id="dinh-huong">
          <div className="tab_title">
            <h2>
              Định hướng
              <span>phát triển bền vững</span>
            </h2>
          </div>

          <div className="container container-min">
            <div className="content">
              <p style={{ marginBottom: '1.6rem' }}>
                Phát triển bền vững hiện nay được quan tâm đến trên phạm vi toàn cầu. Khi nhân loại
                ngày càng tiến bộ, kinh tế ngày càng phát triển, mức độ tiêu hao tài nguyên ngày càng
                gia tăng. Con người tập trung quá độ vào tăng trưởng kinh tế dẫn tới tình trạng các
                nguồn tài nguyên cạn kiệt, môi trường thiên nhiên bị huỷ hoại, mất cân bằng sinh thái
                gây ra hàng loạt thiên tai, dịch bệnh đe doạ trở lại sự sinh tồn của trái đất trong
                tương lai. Phát triển bền vững là sự phát triển hiện tại nhưng cần đảm bảo một tương
                lai tốt đẹp cho hành tinh và nhân loại.
              </p>
              <p>
                <img
                  className="alignright"
                  src="/theme-assets/img/phat-trien-ben-vung/dinh-huong.png"
                  alt="Định hướng phát triển bền vững"
                  width="377"
                  height="348"
                />
              </p>
              <p style={{ marginBottom: '1.6rem' }}>
                Khái niệm về Phát triển bền vững được đề cập đến lần đầu tiên năm 1980 trong bản
                “Chiến lược bảo tồn thế giới” bởi Liên minh Quốc tế Bảo tồn Thiên nhiên và Tài nguyên
                Thiên nhiên (IUCN). Hiện nay, nội hàm của Phát triển bền vững được các tổ chức, quốc
                gia trên thế giới thống nhất là quá trình phát triển có sự kết hợp chặt chẽ, hợp lý
                và hài hòa giữa 3 mặt của sự phát triển, gồm: phát triển kinh tế, phát triển xã hội
                và bảo vệ môi trường.
              </p>
              <p style={{ marginBottom: '2rem' }}>
                Là một doanh nghiệp Dược phẩm, với sứ mệnh nâng cao chất lượng cuộc sống người Việt,
                XNK Trung ương 29 triển khai những hoạt động kinh doanh theo định hướng phát triển bền vững,
                vì sự phát triển kinh tế, tiến bộ xã hội và bảo vệ môi trường. XNK Trung ương 29
                luôn ý thức được trách nhiệm xã hội của doanh nghiệp, từ đó đóng góp vào sự phát
                triển bền vững của Việt Nam nói riêng và Thế giới nói chung.
              </p>
              <div className="noidung" style={{ clear: 'both' }}>
                <p className="title_noidung">
                  <strong>
                    Định hướng phát triển bền vững của XNK Trung ương 29 tập trung vào 5 nội dung
                    sau:
                  </strong>
                </p>
              </div>
            </div>

            <div className="groups">
              {SUSTAINABILITY_PILLARS.map((pillar, idx) => (
                <div key={idx} className="item">
                  <div className="inner">
                    <div className="icon">
                      <img
                        src={pillar.icon}
                        alt={pillar.highlight}
                        width="120"
                        height="120"
                      />
                    </div>
                    <div className="detail">
                      <p>
                        {pillar.text} <b>{pillar.highlight}</b>
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
