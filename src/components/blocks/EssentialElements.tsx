import type { ReactNode } from 'react';
import { useCatalog } from '../../context/CatalogContext';

/* ===========================
   1. HEADING & TEXT ELEMENT
=========================== */
export interface HeadingTextElementProps {
  kicker: string;
  heading: string;
  body: string;
  level: 'h1' | 'h2' | 'h3';
  align: 'left' | 'center' | 'right';
  theme: 'transparent' | 'light' | 'dark';
}

export function HeadingTextElement({
  kicker,
  heading,
  body,
  level,
  align,
  theme,
}: HeadingTextElementProps) {
  const Tag = level || 'h2';
  return (
    <div
      className={`puck-el-text puck-el-text--${align} puck-el-text--${theme}`}
    >
      <div className="puck-el-text__inner">
        {kicker && <span className="puck-el-text__kicker">{kicker}</span>}
        {heading && <Tag className="puck-el-text__heading">{heading}</Tag>}
        {body && <p className="puck-el-text__body">{body}</p>}
      </div>
    </div>
  );
}

/* ===========================
   2. CTA BUTTON ELEMENT
=========================== */
export interface ButtonCtaElementProps {
  label: string;
  actionType: 'marketplace' | 'link';
  href: string;
  productName: string;
  productPrice: string;
  variant: 'primary' | 'dark' | 'outline';
  align: 'left' | 'center' | 'right';
  isEditing?: boolean;
}

export function ButtonCtaElement({
  label,
  actionType,
  href,
  productName,
  productPrice,
  variant,
  align,
  isEditing = false,
}: ButtonCtaElementProps) {
  const catalog = useCatalog();

  return (
    <div className={`puck-el-btn-wrap puck-el-btn-wrap--${align}`}>
      {actionType === 'link' ? (
        <a
          href={isEditing ? undefined : href || '#'}
          onClick={isEditing ? (e) => e.preventDefault() : undefined}
          className={`puck-el-btn puck-el-btn--${variant}`}
        >
          {label || 'Explore Now'}
        </a>
      ) : (
        <button
          type="button"
          className={`puck-el-btn puck-el-btn--${variant}`}
          onClick={() => {
            if (!isEditing) {
              catalog?.openMarketplace(
                productName || 'VINTZ SportWear',
                productPrice || 'Rp. 800.000,00'
              );
            }
          }}
        >
          {label || 'Buy Now'}
        </button>
      )}
    </div>
  );
}

/* ===========================
   3. IMAGE / MEDIA ELEMENT
=========================== */
export interface ImageCardElementProps {
  src: string;
  alt: string;
  caption: string;
  maxWidth: 'sm' | 'md' | 'lg' | 'full';
  aspectRatio: 'auto' | '16/9' | '4/5' | '1/1';
  rounded: boolean;
}

export function ImageCardElement({
  src,
  alt,
  caption,
  maxWidth,
  aspectRatio,
  rounded,
}: ImageCardElementProps) {
  return (
    <figure className={`puck-el-image puck-el-image--${maxWidth}`}>
      <div
        className={`puck-el-image__frame ${rounded ? 'is-rounded' : ''}`}
        style={
          aspectRatio !== 'auto' ? { aspectRatio } : undefined
        }
      >
        <img
          src={src || '/assets/spirit-1.png'}
          alt={alt || 'VINTZ SportWear visual'}
          className="puck-el-image__img"
        />
      </div>
      {caption && (
        <figcaption className="puck-el-image__caption">{caption}</figcaption>
      )}
    </figure>
  );
}

/* ===========================
   4. FEATURE CARDS ELEMENT (Add/Remove Items)
=========================== */
export interface FeatureCardItem {
  badge: string;
  title: string;
  description: string;
}

export interface FeatureGridElementProps {
  heading: string;
  theme: 'light' | 'dark';
  columns: '2' | '3';
  items: FeatureCardItem[];
}

export function FeatureGridElement({
  heading,
  theme,
  columns,
  items,
}: FeatureGridElementProps) {
  return (
    <section
      className={`puck-el-features puck-el-features--${theme}`}
      aria-label={heading || 'Features'}
    >
      <div className="puck-el-features__inner">
        {heading && <h2 className="puck-el-features__heading">{heading}</h2>}
        <div
          className={`puck-el-features__grid puck-el-features__grid--cols-${columns}`}
        >
          {(items ?? []).map((item, idx) => (
            <article className="puck-el-feature-card" key={`${item.title}-${idx}`}>
              {item.badge && (
                <span className="puck-el-feature-card__badge">{item.badge}</span>
              )}
              <h3 className="puck-el-feature-card__title">{item.title}</h3>
              {item.description && (
                <p className="puck-el-feature-card__desc">{item.description}</p>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ===========================
   5. FLEXIBLE SECTION WITH SLOTS
=========================== */
export interface FlexibleSectionViewProps {
  layout: '1-col' | '2-col';
  theme: 'light' | 'dark';
  verticalPadding: 'sm' | 'md' | 'lg';
  columnOneNode: ReactNode;
  columnTwoNode?: ReactNode;
}

export function FlexibleSectionView({
  layout,
  theme,
  verticalPadding,
  columnOneNode,
  columnTwoNode,
}: FlexibleSectionViewProps) {
  return (
    <section
      className={`puck-flex-section puck-flex-section--${theme} puck-flex-section--pad-${verticalPadding}`}
    >
      <div
        className={`puck-flex-section__inner ${layout === '2-col' ? 'is-two-col' : 'is-one-col'}`}
      >
        <div className="puck-flex-section__col">{columnOneNode}</div>
        {layout === '2-col' && (
          <div className="puck-flex-section__col">{columnTwoNode}</div>
        )}
      </div>
    </section>
  );
}
