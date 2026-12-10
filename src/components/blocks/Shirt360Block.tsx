import { useEffect, useState } from 'react';
import { TShirtSequenceCanvas } from '../TShirtSequenceCanvas';
import { useCatalog } from '../../context/CatalogContext';

export interface Shirt360BlockProps {
  title: string;
  subtitle: string;
  sequenceBasePath: string;
  defaultView: 'front' | 'back';
  size: 'sm' | 'md' | 'lg';
  theme: 'light' | 'dark';
  interactive: boolean;
  showFlipButton: boolean;
  dragHint: string;
  showBuyButton: boolean;
  buyLabel: string;
  price: string;
  isEditing?: boolean;
}

const SIZE_HEIGHT: Record<Shirt360BlockProps['size'], string> = {
  sm: '340px',
  md: '460px',
  lg: '580px',
};

export function Shirt360Block({
  title,
  subtitle,
  sequenceBasePath,
  defaultView,
  size,
  theme,
  interactive,
  showFlipButton,
  dragHint,
  showBuyButton,
  buyLabel,
  price,
  isEditing = false,
}: Shirt360BlockProps) {
  const catalog = useCatalog();
  const [view, setView] = useState<'front' | 'back'>(defaultView);
  const [spinTrigger, setSpinTrigger] = useState(0);
  const [spinDirection, setSpinDirection] = useState<1 | -1>(1);

  useEffect(() => {
    setView(defaultView);
  }, [defaultView]);

  const flipSide = () => {
    setSpinDirection((prev) => (prev === 1 ? -1 : 1));
    setView((prev) => (prev === 'front' ? 'back' : 'front'));
    setSpinTrigger((n) => n + 1);
  };

  const isDark = theme === 'dark';

  return (
    <section
      className={`puck-3d-showcase ${isDark ? 'puck-3d-showcase--dark' : 'puck-3d-showcase--light'}`}
      aria-label={title || '360-degree Shirt Showcase'}
    >
      <div className="puck-3d-showcase__inner">
        {(title || subtitle) && (
          <div className="puck-3d-showcase__header">
            {title && <h2 className="puck-3d-showcase__title">{title}</h2>}
            {subtitle && <p className="puck-3d-showcase__sub">{subtitle}</p>}
          </div>
        )}

        <div
          className="puck-3d-showcase__stage"
          style={{ height: SIZE_HEIGHT[size] ?? SIZE_HEIGHT.md }}
        >
          {isEditing && (
            <span className="puck-3d-editor-pill">360° Interactive Element</span>
          )}
          <TShirtSequenceCanvas
            sequenceBasePath={sequenceBasePath}
            switchDirection={1}
            view={view}
            spinTrigger={spinTrigger}
            spinDirection={spinDirection}
            onSideChange={setView}
            editorPreview={isEditing}
            interactive={interactive}
          />
        </div>

        <div className="puck-3d-showcase__controls">
          {dragHint && (
            <span className="puck-3d-showcase__hint">
              {dragHint} · {view === 'front' ? 'Front' : 'Back'}
            </span>
          )}

          <div className="puck-3d-showcase__actions">
            {showFlipButton && (
              <button
                type="button"
                className="puck-3d-showcase__flip-btn"
                onClick={flipSide}
                disabled={isEditing}
              >
                Flip {view === 'front' ? 'Back' : 'Front'}
              </button>
            )}

            {showBuyButton && (
              <button
                type="button"
                className="puck-3d-showcase__buy-btn"
                onClick={() => {
                  if (!isEditing) {
                    catalog?.openMarketplace(title || 'VINTZ T-Shirt', price);
                  }
                }}
              >
                {buyLabel || 'Buy Now'} {price ? `· ${price}` : ''}
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
