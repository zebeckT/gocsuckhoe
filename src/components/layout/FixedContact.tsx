'use client';

import React from 'react';
import { HAS_SHOP_LINKS, SOCIAL_AND_SHOP_LINKS } from '@/data/navigation';
import { useUI } from '@/context/UIContext';

export default function FixedContact() {
  const { openShopModal } = useUI();
  const { messenger, zalo } = SOCIAL_AND_SHOP_LINKS;

  // Kênh nào chưa có link thì ẩn; không còn kênh nào thì ẩn cả cụm nút.
  if (!HAS_SHOP_LINKS && !messenger && !zalo) return null;

  return (
    <div className="fixed_contact">
      <div className="group">
        {HAS_SHOP_LINKS && (
          <a
            href="#modal_cart"
            className="btn_modal"
            onClick={(e) => {
              e.preventDefault();
              openShopModal();
            }}
            aria-label="Mua hàng online"
          >
            <span className="buy_now">Mua hàng</span>
          </a>
        )}
        {messenger && (
          <a
            target="_blank"
            rel="noopener noreferrer"
            href={messenger}
            aria-label="Chat qua Facebook Messenger"
          >
            <span className="messages">messages</span>
          </a>
        )}
        {zalo && (
          <a
            target="_blank"
            rel="noopener noreferrer"
            href={zalo}
            aria-label="Chat qua Zalo Official Account"
          >
            <span className="zalo">zalo</span>
          </a>
        )}
      </div>
    </div>
  );
}
