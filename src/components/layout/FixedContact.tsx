'use client';

import React from 'react';
import { SOCIAL_AND_SHOP_LINKS } from '@/data/navigation';
import { useUI } from '@/context/UIContext';

export default function FixedContact() {
  const { openShopModal } = useUI();

  return (
    <div className="fixed_contact">
      <div className="group">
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
        <a
          target="_blank"
          rel="noopener noreferrer"
          href={SOCIAL_AND_SHOP_LINKS.messenger}
          aria-label="Chat qua Facebook Messenger"
        >
          <span className="messages">messages</span>
        </a>
        <a
          target="_blank"
          rel="noopener noreferrer"
          href={SOCIAL_AND_SHOP_LINKS.zalo}
          aria-label="Chat qua Zalo Official Account"
        >
          <span className="zalo">zalo</span>
        </a>
      </div>
    </div>
  );
}
