import { useEffect, useMemo, useRef, useState } from 'react';
import { TShirtSequenceCanvas } from '../TShirtSequenceCanvas';

export interface HeroModelItem {
  name: string;
  path: string;
}

export interface DetailHotspotItem {
  label: string;
  title: string;
  text: string;
}

export interface ImageItem {
  src: string;
}

export interface HeroMoveDetailBlockProps {
  topWordmark: string;
  bottomWordmark: string;
  showMarquee: boolean;
  tapeText: string;
  showViewBadge: boolean;
  showScrollPrompt: boolean;
  scrollLabel: string;
  heroModels: HeroModelItem[];
  showMovementSection: boolean;
  moveHeadline: string;
  moveRowTop: ImageItem[];
  moveRowBottom: ImageItem[];
  showSpecSection: boolean;
  detailHeading: string;
  fabricPreviewImage: string;
  detailHotspots: DetailHotspotItem[];
  agilityCards: ImageItem[];
  isEditing?: boolean;
}

const DOT_CLASSES = ['detail-dot--1', 'detail-dot--2', 'detail-dot--3'] as const;

export function HeroMoveDetailBlock({
  topWordmark,
  bottomWordmark,
  showMarquee,
  tapeText,
  showViewBadge,
  showScrollPrompt,
  scrollLabel,
  heroModels,
  showMovementSection,
  moveHeadline,
  moveRowTop,
  moveRowBottom,
  showSpecSection,
  detailHeading,
  fabricPreviewImage,
  detailHotspots,
  agilityCards,
  isEditing = false,
}: HeroMoveDetailBlockProps) {
  const heroMoveWrapperRef = useRef<HTMLDivElement>(null);
  const heroSectionRef = useRef<HTMLElement>(null);
  const moveTrackRef = useRef<HTMLDivElement>(null);
  const detailTrackRef = useRef<HTMLDivElement>(null);
  const detailDotsRef = useRef<HTMLDivElement>(null);
  const lastScrollDetailRef = useRef<number>(0);

  const safeModels = useMemo<HeroModelItem[]>(
    () =>
      heroModels && heroModels.length > 0
        ? heroModels
        : [{ name: 'Classic Tee', path: '/sequence' }],
    [heroModels]
  );

  const modelPaths = useMemo(() => safeModels.map((m) => m.path), [safeModels]);

  const [heroModelIdx, setHeroModelIdx] = useState<number>(0);
  const [switchDirection, setSwitchDirection] = useState<1 | -1>(1);
  const [heroView, setHeroView] = useState<'front' | 'back'>('front');
  const [spinTrigger, setSpinTrigger] = useState(0);
  const [spinDirection, setSpinDirection] = useState<1 | -1>(1);
  const [activeDetail, setActiveDetail] = useState<number>(0);

  const safeIdx = heroModelIdx % safeModels.length;
  const activeHeroModel = safeModels[safeIdx];

  const safeHotspots = useMemo<DetailHotspotItem[]>(
    () => (detailHotspots && detailHotspots.length > 0 ? detailHotspots : []),
    [detailHotspots]
  );
  const clampedDetail =
    safeHotspots.length > 0
      ? Math.min(activeDetail, safeHotspots.length - 1)
      : 0;

  useEffect(() => {
    if (isEditing) return;

    let rafId = 0;
    let currentP12 = 0;
    let currentP23 = 0;
    let currentP34 = 0;

    const updateParallax = () => {
      rafId = requestAnimationFrame(updateParallax);
      const wrapper = heroMoveWrapperRef.current;
      const hero = heroSectionRef.current;
      const moveTrack = moveTrackRef.current;
      const detailTrack = detailTrackRef.current;
      if (!wrapper || !hero) return;

      const heroH = hero.offsetHeight || window.innerHeight || 1;
      const wrapperRect = wrapper.getBoundingClientRect();
      const localSy = Math.max(0, -wrapperRect.top);

      // Phase 1: Page 1 -> Page 2 (0 .. heroH)
      const rawP12 = showMovementSection
        ? Math.min(1, Math.max(0, localSy / heroH))
        : 0;
      currentP12 += (rawP12 - currentP12) * 0.16;
      if (Math.abs(rawP12 - currentP12) < 0.0004) currentP12 = rawP12;

      // Page 2 dwell ends at moveEnd, then Phase 2 (Page 2 -> Page 3) transitions across heroH
      const moveStart = moveTrack ? moveTrack.offsetTop : heroH;
      const moveEnd = moveTrack
        ? moveStart + Math.max(0, moveTrack.offsetHeight - heroH)
        : showMovementSection
          ? 2.2 * heroH
          : 0;
      const rawP23 = showSpecSection
        ? Math.min(1, Math.max(0, (localSy - moveEnd) / heroH))
        : 0;
      currentP23 += (rawP23 - currentP23) * 0.16;
      if (Math.abs(rawP23 - currentP23) < 0.0004) currentP23 = rawP23;

      // Phase 3: Page 3 scroll-driven progression -> Page 4 curtain overlap
      const detailStart = detailTrack
        ? detailTrack.offsetTop
        : moveEnd + (showSpecSection ? heroH : 0);
      const detailSpan = detailTrack
        ? Math.max(1, detailTrack.offsetHeight - heroH)
        : showSpecSection
          ? 3.2 * heroH
          : 1;
      const detailEnd = showSpecSection ? detailStart + detailSpan : moveEnd;

      if (
        showSpecSection &&
        safeHotspots.length > 0 &&
        localSy >= detailStart - heroH * 0.1 &&
        localSy <= detailEnd + heroH * 0.1
      ) {
        const detailProgress = Math.min(
          1,
          Math.max(0, (localSy - detailStart) / detailSpan)
        );
        const count = safeHotspots.length;
        const scrollSlide = Math.min(
          count - 1,
          Math.floor(detailProgress * count)
        );
        if (scrollSlide !== lastScrollDetailRef.current) {
          lastScrollDetailRef.current = scrollSlide;
          setActiveDetail(scrollSlide);
        }
      }

      const rawP34 = Math.min(1, Math.max(0, (localSy - detailEnd) / heroH));
      currentP34 += (rawP34 - currentP34) * 0.16;
      if (Math.abs(rawP34 - currentP34) < 0.0004) currentP34 = rawP34;

      wrapper.style.setProperty('--p', currentP12.toFixed(4));
      wrapper.style.setProperty('--p23', currentP23.toFixed(4));
      wrapper.style.setProperty('--p34', currentP34.toFixed(4));

      if (detailDotsRef.current) {
        detailDotsRef.current.classList.toggle(
          'visible',
          showSpecSection && currentP23 > 0.7 && currentP34 < 0.75
        );
      }

      const mainEl = wrapper.closest('main');
      if (mainEl instanceof HTMLElement) {
        mainEl.style.setProperty('--p23', currentP23.toFixed(4));
        mainEl.style.setProperty('--p34', currentP34.toFixed(4));
      }
    };

    rafId = requestAnimationFrame(updateParallax);
    return () => cancelAnimationFrame(rafId);
  }, [isEditing, safeHotspots.length, showMovementSection, showSpecSection]);

  const switchHeroModel = (step: 1 | -1) => {
    setSwitchDirection(step);
    setHeroModelIdx(
      (prev) => (prev + step + safeModels.length) % safeModels.length
    );
  };

  const flipHeroSide = () => {
    setSpinDirection((prev) => (prev === 1 ? -1 : 1));
    setHeroView((prev) => (prev === 'front' ? 'back' : 'front'));
    setSpinTrigger((n) => n + 1);
  };

  const topSrcs = (moveRowTop ?? []).map((i) => i.src).filter(Boolean);
  const bottomSrcs = (moveRowBottom ?? []).map((i) => i.src).filter(Boolean);
  const agilitySrcs = (agilityCards ?? []).map((i) => i.src).filter(Boolean);

  return (
    <div
      ref={heroMoveWrapperRef}
      className={`hero-move-wrapper ${isEditing ? 'puck-editing-compact' : ''}`}
    >
      {/* NATIVE COMPOSITOR STICKY SHIRT TRACK */}
      <div className="hero-move-sticky-track">
        <div className="hero-move-sticky-layer">
          <div className="hero-move-parallax-rig">
            <TShirtSequenceCanvas
              sequenceBasePath={activeHeroModel.path}
              switchDirection={switchDirection}
              preloadPaths={modelPaths}
              view={heroView}
              spinTrigger={spinTrigger}
              spinDirection={spinDirection}
              onSideChange={setHeroView}
              editorPreview={isEditing}
            />

            {showSpecSection && safeHotspots.length > 0 && (
              <div ref={detailDotsRef} className="detail-dots-layer">
                {safeHotspots.slice(0, 3).map((spot, idx) => (
                  <button
                    key={`${spot.label}-${idx}`}
                    type="button"
                    className={`detail-dot ${DOT_CLASSES[idx] ?? 'detail-dot--1'} ${clampedDetail === idx ? 'active' : ''}`}
                    onClick={() => setActiveDetail(idx)}
                    onMouseEnter={() => setActiveDetail(idx)}
                    aria-label={`Inspect ${spot.title}`}
                  >
                    <span className="detail-dot-core" />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="hero-move-pages">
        {/* SECTION 1: HERO */}
        <section
          ref={heroSectionRef}
          id="home"
          className="hero-section"
          aria-label="VINTZ SportWear Hero"
        >
          <div className="hero-canvas">
            {topWordmark && (
              <span
                className="hero-bg-word hero-bg-word--top"
                aria-hidden="true"
              >
                {topWordmark}
              </span>
            )}
            {bottomWordmark && (
              <span
                className="hero-bg-word hero-bg-word--bottom"
                aria-hidden="true"
              >
                {bottomWordmark}
              </span>
            )}

            {showMarquee && tapeText && (
              <div className="hero-tape-wrapper" aria-hidden="true">
                <div className="hero-tape-track">
                  <span className="hero-tape-text">{tapeText}</span>
                  <span className="hero-tape-text">{tapeText}</span>
                </div>
              </div>
            )}

            {safeModels.length > 1 && (
              <>
                <button
                  type="button"
                  className="hero-arrow hero-arrow--left"
                  onClick={() => switchHeroModel(-1)}
                  aria-label="Previous shirt model"
                >
                  <img src="/assets/arrow-left.svg" alt="" />
                </button>

                <button
                  type="button"
                  className="hero-arrow hero-arrow--right"
                  onClick={() => switchHeroModel(1)}
                  aria-label="Next shirt model"
                >
                  <img src="/assets/arrow-right.svg" alt="" />
                </button>
              </>
            )}

            {showViewBadge && (
              <button
                type="button"
                className="hero-view-badge"
                onClick={flipHeroSide}
                title="Click to flip Front / Back"
              >
                {activeHeroModel.name} ·{' '}
                {heroView === 'front' ? 'Front View' : 'Back View'}
              </button>
            )}

            {showScrollPrompt && (
              <a href="#movement" className="hero-scroll">
                <img
                  src="/assets/mouse-down.svg"
                  alt=""
                  className="hero-scroll-icon"
                />
                <span className="hero-scroll-label">{scrollLabel}</span>
              </a>
            )}
          </div>
        </section>

        {/* SECTION 2: BUILD FOR PEOPLE TO MOVE (Optional / Toggleable) */}
        {showMovementSection && (
          <div ref={moveTrackRef} id="movement" className="move-track">
            <section className="move-section" aria-label={moveHeadline}>
              {moveHeadline && <h1 className="move-headline">{moveHeadline}</h1>}

              <div className="move-strips" aria-hidden="true">
                {topSrcs.length > 0 && (
                  <div className="move-strip move-strip--top">
                    <div className="move-strip-track move-strip-track--left">
                      {[...topSrcs, ...topSrcs, ...topSrcs].map((src, idx) => (
                        <div className="move-strip-card" key={`mt-${idx}`}>
                          <img src={src} alt="" />
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {bottomSrcs.length > 0 && (
                  <div className="move-strip move-strip--bottom">
                    <div className="move-strip-track move-strip-track--right">
                      {[...bottomSrcs, ...bottomSrcs, ...bottomSrcs].map(
                        (src, idx) => (
                          <div className="move-strip-card" key={`mb-${idx}`}>
                            <img src={src} alt="" />
                          </div>
                        )
                      )}
                    </div>
                  </div>
                )}
              </div>
            </section>
          </div>
        )}

        {/* SECTION 3: VINTZ SPORTWEAR / SPEC (Optional / Toggleable) */}
        {showSpecSection && (
          <div ref={detailTrackRef} id="spec" className="detail-track">
            <section
              className="detail-section"
              aria-label="VINTZ SportWear Details"
            >
              <div className="detail-inner">
                <div className="detail-left">
                  {detailHeading && (
                    <h2 className="detail-heading">{detailHeading}</h2>
                  )}

                  {safeHotspots.length > 0 && (
                    <>
                      <div
                        className="detail-bars"
                        role="tablist"
                        aria-label="VINTZ SportWear highlights"
                      >
                        {safeHotspots.map((spot, idx) => (
                          <button
                            key={`bar-${idx}`}
                            type="button"
                            role="tab"
                            aria-selected={clampedDetail === idx}
                            className={`detail-bar ${clampedDetail === idx ? 'active' : ''}`}
                            onClick={() => setActiveDetail(idx)}
                            aria-label={spot.title}
                          />
                        ))}
                      </div>

                      <div
                        className="detail-panel"
                        key={`panel-${clampedDetail}`}
                      >
                        {clampedDetail === 1 && fabricPreviewImage && (
                          <div className="detail-fabric-preview">
                            <img
                              src={fabricPreviewImage}
                              alt="VINTZ heavyweight breathable cotton knit close-up"
                            />
                          </div>
                        )}

                        <h3 className="detail-subtitle">
                          {safeHotspots[clampedDetail].title}
                        </h3>

                        {safeHotspots[clampedDetail].text && (
                          <p className="detail-copy">
                            {safeHotspots[clampedDetail].text}
                          </p>
                        )}

                        {clampedDetail === 2 && agilitySrcs.length > 0 && (
                          <div className="detail-agility-collage">
                            {agilitySrcs.slice(0, 3).map((src, idx) => (
                              <div
                                className={`detail-agility-card detail-agility-card--${idx + 1}`}
                                key={`${src}-${idx}`}
                              >
                                <img
                                  src={src}
                                  alt="VINTZ strength and agility athlete"
                                />
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </>
                  )}
                </div>
              </div>
            </section>
          </div>
        )}
      </div>
    </div>
  );
}
