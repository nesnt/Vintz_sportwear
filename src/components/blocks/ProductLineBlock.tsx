import { useMemo, useState } from 'react';
import { TShirtSequenceCanvas } from '../TShirtSequenceCanvas';
import { useCatalog } from '../../context/CatalogContext';

export interface ProductBlockItem {
  tabLabel: string;
  name: string;
  path: string;
  price: string;
  description: string;
  frontTitle: string;
  frontSubtitle: string;
  frontDescription: string;
  backTitle: string;
  backSubtitle: string;
  backDescription: string;
}

export interface ProductLineBlockProps {
  kicker: string;
  showFeatures: boolean;
  showPrice: boolean;
  showBuyButton: boolean;
  buyLabelDesktop: string;
  buyLabelMobile: string;
  products: ProductBlockItem[];
  isEditing?: boolean;
}

export function ProductLineBlock({
  kicker,
  showFeatures,
  showPrice,
  showBuyButton,
  buyLabelDesktop,
  buyLabelMobile,
  products,
  isEditing = false,
}: ProductLineBlockProps) {
  const catalog = useCatalog();
  const safeProducts = useMemo<ProductBlockItem[]>(
    () =>
      products && products.length > 0
        ? products
        : [
            {
              tabLabel: 'Running T-Shirt',
              name: 'Running T-Shirt',
              path: '/sequence-d3',
              price: 'Rp. 850.000,00',
              description: '',
              frontTitle: 'Front Mark',
              frontSubtitle: '210 GSM Knit',
              frontDescription: '',
              backTitle: 'Back Print',
              backSubtitle: 'Active Cut',
              backDescription: '',
            },
          ],
    [products]
  );

  const preloadPaths = useMemo(
    () => safeProducts.map((p) => p.path),
    [safeProducts]
  );

  const [productIdx, setProductIdx] = useState<number>(0);
  const [productSwitchDir, setProductSwitchDir] = useState<1 | -1>(1);
  const [productView, setProductView] = useState<'front' | 'back'>('front');
  const [productSpinTrigger, setProductSpinTrigger] = useState<number>(0);
  const [productSpinDir, setProductSpinDir] = useState<1 | -1>(1);

  const clampedIdx = productIdx % safeProducts.length;
  const activeProduct = safeProducts[clampedIdx];

  const selectProduct = (nextIdx: number) => {
    if (nextIdx === clampedIdx) return;
    setProductSwitchDir(nextIdx > clampedIdx ? 1 : -1);
    setProductIdx(nextIdx);
  };

  const stepProduct = (step: 1 | -1) => {
    setProductSwitchDir(step);
    setProductIdx(
      (prev) => (prev + step + safeProducts.length) % safeProducts.length
    );
  };

  const selectProductSide = (side: 'front' | 'back') => {
    if (side !== productView) {
      setProductSpinDir(side === 'back' ? 1 : -1);
      setProductView(side);
      setProductSpinTrigger((n) => n + 1);
    }
  };

  const features = [
    {
      id: 'front' as const,
      title: activeProduct.frontTitle,
      subtitle: activeProduct.frontSubtitle,
      description: activeProduct.frontDescription,
    },
    {
      id: 'back' as const,
      title: activeProduct.backTitle,
      subtitle: activeProduct.backSubtitle,
      description: activeProduct.backDescription,
    },
  ];

  return (
    <div
      id="variant"
      className={`product-track ${isEditing ? 'puck-editing-compact' : ''}`}
    >
      <section className="product-section" aria-label="Product Line">
        <div className="product-container">
          <div className="product-header-bar">
            {kicker && <p className="product-kicker">{kicker}</p>}

            {safeProducts.length > 1 && (
              <div
                className="product-tabs"
                role="tablist"
                aria-label="Select VINTZ model"
              >
                {safeProducts.map((item, idx) => (
                  <button
                    key={`${item.tabLabel}-${idx}`}
                    type="button"
                    role="tab"
                    aria-selected={clampedIdx === idx}
                    className={`product-tab ${clampedIdx === idx ? 'active' : ''}`}
                    onClick={() => selectProduct(idx)}
                  >
                    {item.tabLabel}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="product-grid">
            <div className="product-visual">
              {safeProducts.length > 1 && (
                <button
                  type="button"
                  className="product-nav-arrow product-nav-arrow--left"
                  onClick={() => stepProduct(-1)}
                  aria-label="Previous product model"
                >
                  ‹
                </button>
              )}

              <div className="product-3d-frame">
                <TShirtSequenceCanvas
                  sequenceBasePath={activeProduct.path}
                  switchDirection={productSwitchDir}
                  preloadPaths={preloadPaths}
                  view={productView}
                  spinTrigger={productSpinTrigger}
                  spinDirection={productSpinDir}
                  onSideChange={setProductView}
                  editorPreview={isEditing}
                />
              </div>

              {safeProducts.length > 1 && (
                <button
                  type="button"
                  className="product-nav-arrow product-nav-arrow--right"
                  onClick={() => stepProduct(1)}
                  aria-label="Next product model"
                >
                  ›
                </button>
              )}

              <img
                src="/assets/shadow-ellipse.svg"
                alt=""
                className="product-shadow"
              />
              <span className="product-drag-hint">
                Drag 360° to Inspect ·{' '}
                {productView === 'front' ? 'Front' : 'Back'}
              </span>
            </div>

            <div
              className="product-details"
              key={`${activeProduct.name}-${clampedIdx}`}
            >
              <h2 className="product-name">{activeProduct.name}</h2>
              {activeProduct.description && (
                <p className="product-desc">{activeProduct.description}</p>
              )}

              {showFeatures && (
                <div className="product-feature-list">
                  {features.map((feat) => (
                    <button
                      key={feat.id}
                      type="button"
                      className={`product-feature-row ${productView === feat.id ? 'active' : ''}`}
                      onClick={() => selectProductSide(feat.id)}
                    >
                      <span className="product-feature-box">
                        <span className="product-feature-box-title">
                          {feat.title}
                        </span>
                        <span className="product-feature-box-sub">
                          {feat.subtitle}
                        </span>
                      </span>
                      <span className="product-feature-copy">
                        {feat.description}
                      </span>
                    </button>
                  ))}
                </div>
              )}

              {showPrice && (
                <div className="product-price-row">
                  <span className="product-price-label">Price :</span>
                  <span className="product-price-value">
                    {activeProduct.price}
                  </span>
                </div>
              )}

              {showBuyButton && (
                <button
                  type="button"
                  className="product-buy-btn"
                  onClick={() => {
                    if (!isEditing) {
                      catalog?.openMarketplace(
                        activeProduct.name,
                        activeProduct.price
                      );
                    }
                  }}
                >
                  <span className="product-buy-label--desktop">
                    {buyLabelDesktop}
                  </span>
                  <span className="product-buy-label--mobile">
                    {buyLabelMobile}
                  </span>
                </button>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
