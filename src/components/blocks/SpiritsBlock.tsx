import { useEffect, useRef, useState } from 'react';
import type { ImageItem } from './HeroMoveDetailBlock';

export interface SpiritPillarItem {
  tag: string;
  text: string;
}

export interface SpiritsBlockProps {
  logoTitle: string;
  showVerticalTitle: boolean;
  verticalTitle: string;
  backgroundImage: string;
  pillars: SpiritPillarItem[];
  showGallery: boolean;
  leftGallery: ImageItem[];
  rightGallery: ImageItem[];
  isEditing?: boolean;
}

export function SpiritsBlock({
  logoTitle,
  showVerticalTitle,
  verticalTitle,
  backgroundImage,
  pillars,
  showGallery,
  leftGallery,
  rightGallery,
  isEditing = false,
}: SpiritsBlockProps) {
  const spiritsTrackRef = useRef<HTMLDivElement>(null);
  const [activePillar, setActivePillar] = useState<number>(0);

  const safePillars = pillars && pillars.length > 0 ? pillars : [];
  const clampedPillar =
    safePillars.length > 0
      ? Math.min(activePillar, safePillars.length - 1)
      : 0;

  useEffect(() => {
    const spiritsTrack = spiritsTrackRef.current;
    if (!spiritsTrack) return;

    if (isEditing) {
      spiritsTrack.style.setProperty('--s1', '1');
      spiritsTrack.style.setProperty('--s2', '1');
      spiritsTrack.style.setProperty('--s3', '1');
      spiritsTrack.style.setProperty('--sm1', '1');
      spiritsTrack.style.setProperty('--sm2', '1');
      return;
    }

    let rafId = 0;
    let currentSpiritsP = 0;

    const updateSpirits = () => {
      rafId = requestAnimationFrame(updateSpirits);
      const track = spiritsTrackRef.current;
      if (!track) return;

      const heroH = window.innerHeight || 1;
      const rect = track.getBoundingClientRect();
      const scrolledInto = -rect.top;
      const revealSpan = Math.max(1, track.offsetHeight - heroH * 1.35);

      const rawSpiritsP = Math.min(1, Math.max(0, scrolledInto / revealSpan));
      currentSpiritsP += (rawSpiritsP - currentSpiritsP) * 0.14;
      if (Math.abs(rawSpiritsP - currentSpiritsP) < 0.0004) {
        currentSpiritsP = rawSpiritsP;
      }

      const s1 = Math.min(1, Math.max(0, (currentSpiritsP - 0.05) / 0.17));
      const s2 = Math.min(1, Math.max(0, (currentSpiritsP - 0.38) / 0.18));
      const s3 = Math.min(1, Math.max(0, (currentSpiritsP - 0.72) / 0.2));
      const sm1 = 1 - Math.min(1, Math.max(0, (currentSpiritsP - 0.36) / 0.16));
      const sm2 = Math.min(1, Math.max(0, (currentSpiritsP - 0.46) / 0.18));

      track.style.setProperty('--s1', s1.toFixed(4));
      track.style.setProperty('--s2', s2.toFixed(4));
      track.style.setProperty('--s3', s3.toFixed(4));
      track.style.setProperty('--sm1', sm1.toFixed(4));
      track.style.setProperty('--sm2', sm2.toFixed(4));
    };

    rafId = requestAnimationFrame(updateSpirits);
    return () => cancelAnimationFrame(rafId);
  }, [isEditing]);

  const leftSrcs = (leftGallery ?? []).map((i) => i.src).filter(Boolean);
  const rightSrcs = (rightGallery ?? []).map((i) => i.src).filter(Boolean);

  return (
    <div
      ref={spiritsTrackRef}
      className={`spirits-track ${isEditing ? 'puck-editing-compact' : ''}`}
    >
      <section
        className="spirits-section"
        aria-label="Vintz Logo and Our Spirits"
      >
        <img
          src={backgroundImage || '/assets/fabric-logo-bg.png'}
          alt="Close-up of VINTZ white emblem printed on black fabric"
          className="spirits-bg"
        />

        <div className="spirits-inner">
          {safePillars.length > 0 && (
            <>
              <div className="spirits-copy">
                <span className="spirits-copy-tag">
                  {safePillars[clampedPillar].tag}
                </span>
                <p className="spirits-copy-text">
                  {safePillars[clampedPillar].text}
                </p>
              </div>

              <img
                src="/assets/callout-top.svg"
                alt=""
                className="spirits-callout spirits-callout--top"
              />
              <img
                src="/assets/callout-bottom.svg"
                alt=""
                className="spirits-callout spirits-callout--bottom"
              />
              <img
                src="/assets/callout-right.svg"
                alt=""
                className="spirits-callout spirits-callout--right"
              />

              {safePillars.slice(0, 3).map((pillar, idx) => (
                <button
                  key={`hotspot-${idx}`}
                  type="button"
                  className={`spirits-hotspot spirits-hotspot--${idx + 1} ${clampedPillar === idx ? 'active' : ''}`}
                  onClick={() => setActivePillar(idx)}
                  onMouseEnter={() => setActivePillar(idx)}
                  aria-label={`Inspect ${pillar.tag}`}
                >
                  <span className="spirits-hotspot-dot" />
                </button>
              ))}
            </>
          )}

          {logoTitle && <h2 className="spirits-logo-title">{logoTitle}</h2>}

          {showVerticalTitle && verticalTitle && (
            <div className="spirits-vertical-title" aria-hidden="true">
              <span>{verticalTitle}</span>
            </div>
          )}

          {showGallery && (leftSrcs.length > 0 || rightSrcs.length > 0) && (
            <div
              className="spirits-gallery"
              aria-label="VINTZ Community Athletes"
            >
              {leftSrcs.length > 0 && (
                <div className="spirits-col spirits-col--left">
                  {[...leftSrcs, ...leftSrcs].map((src, idx) => (
                    <div className="spirits-card" key={`l-${idx}`}>
                      <img src={src} alt="VINTZ SportWear athlete community" />
                    </div>
                  ))}
                </div>
              )}
              {rightSrcs.length > 0 && (
                <div className="spirits-col spirits-col--right">
                  {[...rightSrcs, ...rightSrcs].map((src, idx) => (
                    <div className="spirits-card" key={`r-${idx}`}>
                      <img src={src} alt="VINTZ SportWear training spirit" />
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
