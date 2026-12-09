'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useUI } from '@/context/UIContext';
import { SOCIAL_AND_SHOP_LINKS } from '@/data/navigation';
import { COMPANY } from '@/data/company';

export function GlobalModals() {
  const router = useRouter();
  const {
    isSearchOpen,
    closeSearch,
    isShopModalOpen,
    closeShopModal,
    applyJobTitle,
    closeApplyModal,
    lightbox,
    closeLightbox,
  } = useUI();

  const [searchText, setSearchText] = useState('');
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  // Apply job form state
  const [applicantName, setApplicantName] = useState('');
  const [applicantAddress, setApplicantAddress] = useState('');
  const [applicantPhone, setApplicantPhone] = useState('');
  const [applicantEmail, setApplicantEmail] = useState('');
  const [applicantMessage, setApplicantMessage] = useState('');
  const [cvFileName, setCvFileName] = useState('');
  const [applyError, setApplyError] = useState('');
  const [applySuccess, setApplySuccess] = useState(false);

  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => searchInputRef.current?.focus(), 100);
    }
  }, [isSearchOpen]);

  useEffect(() => {
    if (applyJobTitle) {
      setApplyError('');
      setApplySuccess(false);
    }
  }, [applyJobTitle]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchText.trim();
    closeSearch();
    router.push(q ? `/tim-kiem?q=${encodeURIComponent(q)}` : '/tim-kiem');
  };

  const handleApplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!applicantName.trim() || !applicantAddress.trim() || !applicantPhone.trim() || !applicantEmail.trim()) {
      setApplyError('Vui lòng điền đầy đủ Họ tên, Địa chỉ, Điện thoại và Email bắt buộc (*).');
      return;
    }
    setApplyError('');
    setApplySuccess(true);
  };

  return (
    <>
      {/* Modal Tìm kiếm */}
      <div className={`modal ${isSearchOpen ? 'show' : ''}`} id="modal_search">
        <div className="overlay" onClick={closeSearch}></div>
        <div className="modal_content">
          <span className="modal_close" role="button" aria-label="Đóng tìm kiếm" onClick={closeSearch}>
            <svg width="24" height="24" viewBox="0 0 24 24">
              <g strokeWidth="2">
                <line x1="12" y1="0" x2="12" y2="24"></line>
                <line x1="0" y1="12" x2="24" y2="12"></line>
              </g>
            </svg>
          </span>
          <div className="modal_content_wrap">
            <form role="search" className="search-form" onSubmit={handleSearchSubmit}>
              <button type="submit">Tìm kiếm</button>
              <input
                ref={searchInputRef}
                type="text"
                id="search-form-1"
                placeholder="Tìm kiếm nội dung bạn cần"
                className="search-field"
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                name="q"
              />
            </form>
          </div>
        </div>
      </div>

      {/* Modal Lựa chọn kênh mua hàng online */}
      <div className={`modal ${isShopModalOpen ? 'show' : ''}`} id="modal_cart">
        <div className="overlay" onClick={closeShopModal}></div>
        <div className="modal_content">
          <span className="modal_close" role="button" aria-label="Đóng kênh mua hàng" onClick={closeShopModal}>
            <svg width="24" height="24" viewBox="0 0 24 24">
              <g strokeWidth="2">
                <line x1="12" y1="0" x2="12" y2="24"></line>
                <line x1="0" y1="12" x2="24" y2="12"></line>
              </g>
            </svg>
          </span>
          <div className="modal_content_wrap">
            <div className="modal_brand_logo notranslate" translate="no">
              <img src={COMPANY.logoHeader} alt={COMPANY.name} />
              <strong>{COMPANY.nameUpper}</strong>
            </div>
            <div className="modal_title">LỰA CHỌN KÊNH MUA HÀNG ONLINE</div>
            <div className="shop_chanels">
              {SOCIAL_AND_SHOP_LINKS.lazada && (
                <a
                  className="lazada"
                  target="_blank"
                  rel="noopener noreferrer"
                  href={SOCIAL_AND_SHOP_LINKS.lazada}
                >
                  Lazada
                </a>
              )}
              {SOCIAL_AND_SHOP_LINKS.shopee && (
                <a
                  className="shopee"
                  target="_blank"
                  rel="noopener noreferrer"
                  href={SOCIAL_AND_SHOP_LINKS.shopee}
                >
                  shopee
                </a>
              )}
              {SOCIAL_AND_SHOP_LINKS.tiktokShop && (
                <a
                  className="tiktok-shop"
                  target="_blank"
                  rel="noopener noreferrer"
                  href={SOCIAL_AND_SHOP_LINKS.tiktokShop}
                >
                  tiktok
                </a>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Modal Nộp hồ sơ ứng tuyển */}
      <div className={`modal ${applyJobTitle ? 'show' : ''}`} id="modal_ungtuyen">
        <div className="overlay" onClick={closeApplyModal}></div>
        <div className="modal_content">
          <span className="modal_close" role="button" aria-label="Đóng ứng tuyển" onClick={closeApplyModal}>
            <svg width="24" height="24" viewBox="0 0 24 24">
              <g strokeWidth="2">
                <line x1="12" y1="0" x2="12" y2="24"></line>
                <line x1="0" y1="12" x2="24" y2="12"></line>
              </g>
            </svg>
          </span>
          <div className="modal_content_wrap">
            <div id="form_ungtuyen">
              <div className="ttl_ungtuyen">Nộp hồ sơ ứng tuyển</div>
              <p className="vitri">
                Vị trí ứng tuyển: <b>{applyJobTitle || ''}</b>
              </p>

              {applySuccess ? (
                <div className="form_feedback_success">
                  Cảm ơn bạn <strong>{applicantName}</strong> đã ứng tuyển vị trí{' '}
                  <strong>{applyJobTitle}</strong>! Phòng Nhân sự <strong>{COMPANY.name}</strong> đã ghi nhận hồ sơ và sẽ liên hệ sớm nhất.
                </div>
              ) : (
                <div className="wpcf7">
                  <form className="wpcf7-form" onSubmit={handleApplySubmit} noValidate>
                    <p>
                      <label>Họ và tên*</label>
                      <span className="wpcf7-form-control-wrap">
                        <input
                          type="text"
                          className="wpcf7-form-control"
                          value={applicantName}
                          onChange={(e) => setApplicantName(e.target.value)}
                          required
                        />
                      </span>
                    </p>
                    <p>
                      <label>Địa chỉ*</label>
                      <span className="wpcf7-form-control-wrap">
                        <input
                          type="text"
                          className="wpcf7-form-control"
                          value={applicantAddress}
                          onChange={(e) => setApplicantAddress(e.target.value)}
                          required
                        />
                      </span>
                    </p>
                    <p>
                      <label>Điện thoại*</label>
                      <span className="wpcf7-form-control-wrap">
                        <input
                          type="tel"
                          className="wpcf7-form-control"
                          value={applicantPhone}
                          onChange={(e) => setApplicantPhone(e.target.value)}
                          required
                        />
                      </span>
                    </p>
                    <p>
                      <label>Email*</label>
                      <span className="wpcf7-form-control-wrap">
                        <input
                          type="email"
                          className="wpcf7-form-control"
                          value={applicantEmail}
                          onChange={(e) => setApplicantEmail(e.target.value)}
                          required
                        />
                      </span>
                    </p>
                    <p>
                      <label className="file">
                        Hồ sơ đính kèm*
                        <input
                          type="file"
                          accept=".pdf,.doc,.docx"
                          style={{ display: 'none' }}
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            setCvFileName(file ? file.name : '');
                          }}
                        />
                        <span className="wpcf7-form-control file-select">
                          <em>{cvFileName || 'Lưu ý: Chọn file PDF/DOC tối đa 2MB'}</em>
                        </span>
                      </label>
                    </p>
                    <p>
                      <label>Nội dung</label>
                      <span className="wpcf7-form-control-wrap">
                        <textarea
                          className="wpcf7-form-control"
                          value={applicantMessage}
                          onChange={(e) => setApplicantMessage(e.target.value)}
                        />
                      </span>
                    </p>
                    {applyError && <div className="form_feedback_error">{applyError}</div>}
                    <p>
                      <input className="wpcf7-form-control wpcf7-submit" type="submit" value="Ứng tuyển" />
                    </p>
                  </form>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox xem ảnh phóng to (thay thế Fancybox) */}
      {lightbox && (
        <div className="lightbox_modal" onClick={closeLightbox}>
          <button
            type="button"
            className="lightbox_close"
            onClick={closeLightbox}
            aria-label="Đóng ảnh"
          >
            ×
          </button>
          <img
            src={lightbox.src}
            alt={lightbox.caption || 'XNK Trung ương 29'}
            onClick={(e) => e.stopPropagation()}
          />
          {lightbox.caption && (
            <div className="lightbox_caption" onClick={(e) => e.stopPropagation()}>
              {lightbox.caption}
            </div>
          )}
        </div>
      )}
    </>
  );
}
