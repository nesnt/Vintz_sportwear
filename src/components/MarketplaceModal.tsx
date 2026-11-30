import { useState } from 'react';

interface MarketplaceModalProps {
  open: boolean;
  onClose: () => void;
  productName?: string;
  productPrice?: string;
}

const SIZES = ['S', 'M', 'L', 'XL'] as const;

export function MarketplaceModal({
  open,
  onClose,
  productName = 'Casual T-Shirt',
  productPrice = 'Rp. 800.000,00',
}: MarketplaceModalProps) {
  const [selectedSize, setSelectedSize] = useState<(typeof SIZES)[number]>('L');
  const [orderMessage, setOrderMessage] = useState<string | null>(null);

  if (!open) return null;

  const handleChannelClick = (channel: string) => {
    setOrderMessage(
      `Ready to checkout VINTZ ${productName} (Size ${selectedSize} — ${productPrice}) via ${channel}.`
    );
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="marketplace-modal-title"
      onClick={onClose}
    >
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Close marketplace modal"
        >
          ×
        </button>

        <h3 id="marketplace-modal-title" className="modal-title">
          VINTZ Official Marketplace
        </h3>
        <p className="modal-subtitle">
          {productName} — {productPrice} · Select your size and preferred store.
        </p>

        <div className="size-row" role="radiogroup" aria-label="Select shirt size">
          {SIZES.map((size) => (
            <button
              key={size}
              type="button"
              role="radio"
              aria-checked={selectedSize === size}
              className={`size-btn ${selectedSize === size ? 'active' : ''}`}
              onClick={() => {
                setSelectedSize(size);
                setOrderMessage(null);
              }}
            >
              {size}
            </button>
          ))}
        </div>

        <div className="channel-list">
          <button
            type="button"
            className="channel-btn channel-btn--primary"
            onClick={() => handleChannelClick('WhatsApp Concierge')}
          >
            <span>Order via WhatsApp Official</span>
            <span>→</span>
          </button>
          <button
            type="button"
            className="channel-btn"
            onClick={() => handleChannelClick('Tokopedia Official Store')}
          >
            <span>Tokopedia — VINTZ SportWear</span>
            <span>→</span>
          </button>
          <button
            type="button"
            className="channel-btn"
            onClick={() => handleChannelClick('Shopee Mall')}
          >
            <span>Shopee — VINTZ Official</span>
            <span>→</span>
          </button>
        </div>

        {orderMessage && <div className="modal-status">{orderMessage}</div>}
      </div>
    </div>
  );
}
