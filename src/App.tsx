import { useEffect, useRef, useState } from 'react';
import { MarketplaceModal } from './components/MarketplaceModal';
import { TShirtSequenceCanvas } from './components/TShirtSequenceCanvas';
import { OpeningCurtain } from './components/OpeningCurtain';

interface SpiritPillar {
  id: number;
  tag: string;
  text: string;
}

const SPIRIT_PILLARS: SpiritPillar[] = [
  {
    id: 0,
    tag: '01 · Forward Momentum',
    text: 'Every diagonal slash in the VINTZ emblem captures kinetic drive — engineered for athletes and movers who never settle for standing still.',
  },
  {
    id: 1,
    tag: '02 · Precision Craft',
    text: 'High-density matte emblem print bonded onto breathable heavyweight knit, tested to hold its crisp edge through every rep, wash, and mile.',
  },
  {
    id: 2,
    tag: '03 · Collective Spirit',
    text: 'Built alongside a community of runners, lifters, and everyday creators who turn discipline into daily identity.',
  },
];

const DETAIL_HOTSPOTS = [
  {
    id: 0,
    label: 'VINTZ MOTO',
    title: 'VINTZ MOTO',
    text: 'Built for relentless movement — every seam, cut, and silhouette is engineered to keep you locked in from the first warm-up rep to the final sprint.',
    dotClass: 'detail-dot--1',
  },
  {
    id: 1,
    label: 'BEST FABRIC',
    title: 'Best Fabric For Sportwear',
    text: '240 GSM combed athletic cotton knit engineered for superior breathability, structured drape, and zero-friction comfort through every intense session.',
    dotClass: 'detail-dot--2',
  },
  {
    id: 2,
    label: 'STRENGTH & AGILITY',
    title: 'Perfect For Strength and Agility',
    text: '',
    dotClass: 'detail-dot--3',
  },
] as const;

const DETAIL_AGILITY_CARDS = [
  '/assets/spirit-6.png',
  '/assets/spirit-1.png',
  '/assets/spirit-5.png',
];

interface ProductItem {
  id: string;
  tabLabel: string;
  name: string;
  path: string;
  price: string;
  description: string;
  features: readonly [
    { id: 'front'; title: string; subtitle: string; description: string },
    { id: 'back'; title: string; subtitle: string; description: string },
  ];
}

const PRODUCT_LINE: readonly ProductItem[] = [
  {
    id: 'running',
    tabLabel: 'Running T-Shirt',
    name: 'Running T-Shirt',
    path: '/sequence-d3',
    price: 'Rp. 850.000,00',
    description:
      'Engineered for high-mileage road sessions and tempo runs. Lightweight breathable knit with bold Running Culture back statement and clean VINTZ chest wordmark.',
    features: [
      {
        id: 'front',
        title: 'VINTZ Wordmark',
        subtitle: '210 GSM Knit',
        description:
          'Crisp wide-spaced white VINTZ lettering across the chest on breathable matte jet-black cotton built to keep pace.',
      },
      {
        id: 'back',
        title: 'Running Culture',
        subtitle: 'Back Print',
        description:
          'Bold collegiate RUNNING CULTURE and JUST MOVE · Gerak Dulu back graphic crafted for dedicated street runners.',
      },
    ],
  },
  {
    id: 'sleeveless',
    tabLabel: 'Sleeveless',
    name: 'Sleeveless Muscle Tee',
    path: '/sequence-d2',
    price: 'Rp. 750.000,00',
    description:
      'Unrestricted shoulder mobility for heavy lifting, calisthenics, and intense gym blocks. Tailored deep-cut armholes with heavyweight matte black drape.',
    features: [
      {
        id: 'front',
        title: 'VINTZ Emblem',
        subtitle: 'Open Armhole',
        description:
          'Sculpted sleeveless silhouette with raised white VINTZ chest mark for full overhead and lateral range of motion.',
      },
      {
        id: 'back',
        title: 'Just Move',
        subtitle: 'Heavy Print',
        description:
          'Oversized JUST MOVE and Start Now Not Tomorrow back print designed to stand out through every set.',
      },
    ],
  },
  {
    id: 'casual',
    tabLabel: 'Casual T-Shirt',
    name: 'Casual T-Shirt',
    path: '/sequence',
    price: 'Rp. 800.000,00',
    description:
      'Our signature everyday athletic tee crafted for training sessions and city movement alike. Clean boxy silhouette, bold chest mark, zero compromise.',
    features: [
      {
        id: 'front',
        title: 'Front Mark',
        subtitle: '240 GSM Knit',
        description:
          'Signature raised white VINTZ chest emblem on deep matte jet-black cotton for clean athletic presence anywhere.',
      },
      {
        id: 'back',
        title: 'Relaxed Fit',
        subtitle: 'Active Cut',
        description:
          'Tailored breathable silhouette with JUST MOVE back statement that transitions effortlessly from gym floor to street.',
      },
    ],
  },
];

const PRODUCT_LINE_PATHS = PRODUCT_LINE.map((p) => p.path);

const MOVE_ROW_TOP = [
  '/assets/move-53.png',
  '/assets/move-50.png',
  '/assets/move-55.png',
  '/assets/move-57.png',
];

const MOVE_ROW_BOTTOM = [
  '/assets/move-52.png',
  '/assets/move-51.png',
  '/assets/move-54.png',
  '/assets/move-55.png',
];

const LEFT_GALLERY = [
  '/assets/spirit-5.png',
  '/assets/spirit-1.png',
  '/assets/spirit-2.png',
];

const RIGHT_GALLERY = [
  '/assets/spirit-4.png',
  '/assets/spirit-3.png',
  '/assets/spirit-6.png',
  '/assets/spirit-7.png',
];

const HERO_MODELS = [
  { id: 'classic', name: 'Classic Tee', path: '/sequence' },
  { id: 'sleeveless', name: 'Muscle Tee', path: '/sequence-d2' },
  { id: 'running', name: 'Running Culture', path: '/sequence-d3' },
] as const;

const HERO_MODEL_PATHS = HERO_MODELS.map((m) => m.path);

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [navbarHidden, setNavbarHidden] = useState(false);
  const lastScrollY = useRef(0);
  const mainRef = useRef<HTMLElement>(null);
  const heroMoveWrapperRef = useRef<HTMLDivElement>(null);
  const heroSectionRef = useRef<HTMLElement>(null);
  const moveTrackRef = useRef<HTMLDivElement>(null);
  const detailTrackRef = useRef<HTMLDivElement>(null);
  const detailDotsRef = useRef<HTMLDivElement>(null);
  const lastScrollDetailRef = useRef<number>(0);
  const spiritsTrackRef = useRef<HTMLDivElement>(null);
  const [heroModelIdx, setHeroModelIdx] = useState<number>(0);
  const [switchDirection, setSwitchDirection] = useState<1 | -1>(1);
  const [heroView, setHeroView] = useState<'front' | 'back'>('front');
  const [spinTrigger, setSpinTrigger] = useState(0);
  const [spinDirection, setSpinDirection] = useState<1 | -1>(1);
  const [activeDetail, setActiveDetail] = useState<number>(0);
  const [activePillar, setActivePillar] = useState<number>(0);
  const [productIdx, setProductIdx] = useState<number>(0);
  const [productSwitchDir, setProductSwitchDir] = useState<1 | -1>(1);
  const [productView, setProductView] = useState<'front' | 'back'>('front');
  const [productSpinTrigger, setProductSpinTrigger] = useState<number>(0);
  const [productSpinDir, setProductSpinDir] = useState<1 | -1>(1);
  const [modalOpen, setModalOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [loading, setLoading] = useState(true);
  const [systemReady, setSystemReady] = useState(false);
  const [heroRenderReady, setHeroRenderReady] = useState(false);
  const [productRenderReady, setProductRenderReady] = useState(false);
  const [heroProgress, setHeroProgress] = useState(0);
  const [productProgress, setProductProgress] = useState(0);

  useEffect(() => {
    let cancelled = false;

    const waitForWindowLoad = () =>
      new Promise<void>((resolve) => {
        if (document.readyState === 'complete') {
          resolve();
          return;
        }
        window.addEventListener('load', () => resolve(), { once: true });
      });

    const waitForFonts = () =>
      document.fonts?.ready ? document.fonts.ready.then(() => undefined) : Promise.resolve();

    const waitForImages = () => {
      const imgs = Array.from(document.images);
      const pending = imgs.filter((img) => !img.complete);
      if (pending.length === 0) return Promise.resolve();
      return Promise.all(
        pending.map(
          (img) =>
            new Promise<void>((resolve) => {
              img.addEventListener('load', () => resolve(), { once: true });
              img.addEventListener('error', () => resolve(), { once: true });
            })
        )
      ).then(() => undefined);
    };

    Promise.all([waitForWindowLoad(), waitForFonts()]).then(() =>
      waitForImages().then(() => {
        if (!cancelled) {
          setSystemReady(true);
        }
      })
    );

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!loading) return;
    if (!systemReady || !heroRenderReady || !productRenderReady) return;

    const rafId = requestAnimationFrame(() => {
      setLoading(false);
    });
    return () => cancelAnimationFrame(rafId);
  }, [loading, systemReady, heroRenderReady, productRenderReady]);

  const loadingProgress =
    (systemReady ? 0.2 : 0.05) + heroProgress * 0.4 + productProgress * 0.4;

  useEffect(() => {
    lastScrollY.current = window.scrollY;
    const onScroll = () => {
      const currentY = window.scrollY;
      setScrolled(currentY > 24);

      if (currentY <= 60) {
        setNavbarHidden(false);
      } else if (currentY > lastScrollY.current + 6) {
        setNavbarHidden(true);
      } else if (currentY < lastScrollY.current - 6) {
        setNavbarHidden(false);
      }

      lastScrollY.current = currentY;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // 60fps scroll-progress driver (native CSS sticky handles vertical locking with zero jiggle!)
  useEffect(() => {
    let rafId = 0;
    let currentP12 = 0;
    let currentP23 = 0;
    let currentP34 = 0;
    let currentSpiritsP = 0;

    const updateParallax = () => {
      rafId = requestAnimationFrame(updateParallax);
      const mainEl = mainRef.current;
      const wrapper = heroMoveWrapperRef.current;
      const hero = heroSectionRef.current;
      const moveTrack = moveTrackRef.current;
      const detailTrack = detailTrackRef.current;
      const spiritsTrack = spiritsTrackRef.current;
      if (!wrapper || !hero) return;

      const heroH = hero.offsetHeight || window.innerHeight || 1;
      const sy = window.scrollY;

      // Phase 1: Page 1 -> Page 2 (0 .. heroH)
      const rawP12 = Math.min(1, Math.max(0, sy / heroH));
      currentP12 += (rawP12 - currentP12) * 0.16;
      if (Math.abs(rawP12 - currentP12) < 0.0004) currentP12 = rawP12;

      // Page 2 dwell ends at moveEnd, then Phase 2 (Page 2 -> Page 3) transitions across heroH
      const moveStart = moveTrack ? moveTrack.offsetTop : heroH;
      const moveEnd = moveTrack
        ? moveStart + Math.max(0, moveTrack.offsetHeight - heroH)
        : 2.2 * heroH;
      const rawP23 = Math.min(1, Math.max(0, (sy - moveEnd) / heroH));
      currentP23 += (rawP23 - currentP23) * 0.16;
      if (Math.abs(rawP23 - currentP23) < 0.0004) currentP23 = rawP23;

      // Phase 3: Page 3 (VINTZ SPORTWEAR) scroll-driven 3-slide progression -> Page 4 curtain overlap
      const detailStart = detailTrack ? detailTrack.offsetTop : moveEnd + heroH;
      const detailSpan = detailTrack ? Math.max(1, detailTrack.offsetHeight - heroH) : 3.2 * heroH;
      const detailEnd = detailStart + detailSpan;

      if (sy >= detailStart - heroH * 0.1 && sy <= detailEnd + heroH * 0.1) {
        const detailProgress = Math.min(1, Math.max(0, (sy - detailStart) / detailSpan));
        const scrollSlide = detailProgress < 0.33 ? 0 : detailProgress < 0.66 ? 1 : 2;
        if (scrollSlide !== lastScrollDetailRef.current) {
          lastScrollDetailRef.current = scrollSlide;
          setActiveDetail(scrollSlide);
        }
      }

      const rawP34 = Math.min(1, Math.max(0, (sy - detailEnd) / heroH));
      currentP34 += (rawP34 - currentP34) * 0.16;
      if (Math.abs(rawP34 - currentP34) < 0.0004) currentP34 = rawP34;

      // Page 4 (Vintz Logo / Ours Spirits) sticky dwell & 3-stage sequential reveal with pauses
      const spiritsStart = spiritsTrack ? spiritsTrack.offsetTop : detailEnd + heroH;
      const spiritsEnd = spiritsTrack
        ? spiritsStart + Math.max(0, spiritsTrack.offsetHeight - heroH)
        : spiritsStart + 3.6 * heroH;
      const revealStart = spiritsStart;
      const revealSpan = Math.max(1, spiritsEnd - heroH * 0.35 - revealStart);
      const rawSpiritsP = Math.min(1, Math.max(0, (sy - revealStart) / revealSpan));
      currentSpiritsP += (rawSpiritsP - currentSpiritsP) * 0.14;
      if (Math.abs(rawSpiritsP - currentSpiritsP) < 0.0004) currentSpiritsP = rawSpiritsP;

      const s1 = Math.min(1, Math.max(0, (currentSpiritsP - 0.05) / 0.17));
      const s2 = Math.min(1, Math.max(0, (currentSpiritsP - 0.38) / 0.18));
      const s3 = Math.min(1, Math.max(0, (currentSpiritsP - 0.72) / 0.20));

      // Mobile 2-stage split: Stage 1 (description + Vintz Logo) -> Stage 2 (diagonal photos + Ours Spirits)
      const sm1 = 1 - Math.min(1, Math.max(0, (currentSpiritsP - 0.36) / 0.16));
      const sm2 = Math.min(1, Math.max(0, (currentSpiritsP - 0.46) / 0.18));

      wrapper.style.setProperty('--p', currentP12.toFixed(4));
      wrapper.style.setProperty('--p23', currentP23.toFixed(4));
      wrapper.style.setProperty('--p34', currentP34.toFixed(4));

      if (detailDotsRef.current) {
        detailDotsRef.current.classList.toggle(
          'visible',
          currentP23 > 0.7 && currentP34 < 0.75
        );
      }

      if (spiritsTrack) {
        spiritsTrack.style.setProperty('--s1', s1.toFixed(4));
        spiritsTrack.style.setProperty('--s2', s2.toFixed(4));
        spiritsTrack.style.setProperty('--s3', s3.toFixed(4));
        spiritsTrack.style.setProperty('--sm1', sm1.toFixed(4));
        spiritsTrack.style.setProperty('--sm2', sm2.toFixed(4));
      }

      if (mainEl) {
        mainEl.style.setProperty('--p23', currentP23.toFixed(4));
        mainEl.style.setProperty('--p34', currentP34.toFixed(4));
      }
    };

    rafId = requestAnimationFrame(updateParallax);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const switchHeroModel = (step: 1 | -1) => {
    setSwitchDirection(step);
    setHeroModelIdx((prev) => (prev + step + HERO_MODELS.length) % HERO_MODELS.length);
  };

  const flipHeroSide = () => {
    setSpinDirection((prev) => (prev === 1 ? -1 : 1));
    setHeroView((prev) => (prev === 'front' ? 'back' : 'front'));
    setSpinTrigger((n) => n + 1);
  };

  const activeHeroModel = HERO_MODELS[heroModelIdx];
  const activeProduct = PRODUCT_LINE[productIdx];

  const selectProduct = (nextIdx: number) => {
    if (nextIdx === productIdx) return;
    setProductSwitchDir(nextIdx > productIdx ? 1 : -1);
    setProductIdx(nextIdx);
  };

  const stepProduct = (step: 1 | -1) => {
    setProductSwitchDir(step);
    setProductIdx((prev) => (prev + step + PRODUCT_LINE.length) % PRODUCT_LINE.length);
  };

  const selectProductSide = (side: 'front' | 'back') => {
    if (side !== productView) {
      setProductSpinDir(side === 'back' ? 1 : -1);
      setProductView(side);
      setProductSpinTrigger((n) => n + 1);
    }
  };

  return (
    <div className="vintz-page">
      <OpeningCurtain loading={loading} progress={loadingProgress} />
      {/* NAVBAR */}
      <header
        className={`navbar ${scrolled ? 'scrolled' : ''} ${navbarHidden ? 'navbar-hidden' : ''}`}
      >
        <a href="#home" className="navbar-brand" aria-label="VINTZ Home">
          <img
            src="/assets/black-logo.png"
            alt="VINTZ Logo"
            className="navbar-logo"
          />
          <span className="navbar-wordmark">VINTZ</span>
        </a>

        <nav className="navbar-links" aria-label="Primary Navigation">
          <a href="#home" className="navbar-link">
            Home
          </a>
          <a href="#variant" className="navbar-link">
            Variant
          </a>
          <a href="#spec" className="navbar-link">
            Spec
          </a>
        </nav>

        <div className="navbar-actions">
          <button
            type="button"
            className="navbar-menu-btn"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
          >
            {mobileMenuOpen ? (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M6 6L18 18M18 6L6 18"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
              </svg>
            ) : (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M4 7H20M4 12H20M4 17H20"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
              </svg>
            )}
          </button>

          <button
            type="button"
            className="navbar-cta"
            onClick={() => {
              setMobileMenuOpen(false);
              setModalOpen(true);
            }}
          >
            Marketplace
          </button>
        </div>
      </header>

      {mobileMenuOpen && (
        <div
          className="mobile-nav-backdrop"
          onClick={() => setMobileMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      <nav
        id="mobile-nav-drawer"
        className={`mobile-nav-drawer ${mobileMenuOpen ? 'open' : ''}`}
        aria-label="Mobile Navigation"
        aria-hidden={!mobileMenuOpen}
      >
        <a href="#home" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>
          Home
        </a>
        <a href="#movement" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>
          Movement
        </a>
        <a href="#spec" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>
          Spec
        </a>
        <a href="#variant" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>
          Variant
        </a>
        <a href="#contact" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>
          Contact
        </a>
        <button
          type="button"
          className="mobile-nav-cta"
          onClick={() => {
            setMobileMenuOpen(false);
            setModalOpen(true);
          }}
        >
          Marketplace
        </button>
      </nav>

      <main ref={mainRef}>
        {/* SHARED PARALLAX TRACK: SECTION 1 (HERO) + SECTION 2 (MOVE) + SECTION 3 (DETAIL) */}
        <div ref={heroMoveWrapperRef} className="hero-move-wrapper">
          {/* NATIVE COMPOSITOR STICKY SHIRT TRACK (zero vertical jiggle at any scroll speed!) */}
          <div className="hero-move-sticky-track">
            <div className="hero-move-sticky-layer">
              <div className="hero-move-parallax-rig">
                <TShirtSequenceCanvas
                  sequenceBasePath={activeHeroModel.path}
                  switchDirection={switchDirection}
                  preloadPaths={HERO_MODEL_PATHS}
                  view={heroView}
                  spinTrigger={spinTrigger}
                  spinDirection={spinDirection}
                  onSideChange={setHeroView}
                  onLoadProgress={(loaded, total) =>
                    setHeroProgress(total > 0 ? loaded / total : 1)
                  }
                  onReadyChange={setHeroRenderReady}
                />

                {/* Page 3 interactive hotspot dots locked directly to the 3D shirt landmarks */}
                <div ref={detailDotsRef} className="detail-dots-layer">
                  {DETAIL_HOTSPOTS.map((spot) => (
                    <button
                      key={spot.id}
                      type="button"
                      className={`detail-dot ${spot.dotClass} ${activeDetail === spot.id ? 'active' : ''}`}
                      onClick={() => setActiveDetail(spot.id)}
                      onMouseEnter={() => setActiveDetail(spot.id)}
                      aria-label={`Inspect ${spot.title}`}
                    >
                      <span className="detail-dot-core" />
                    </button>
                  ))}
                </div>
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
              <span className="hero-bg-word hero-bg-word--top" aria-hidden="true">
                VINTZ
              </span>
              <span className="hero-bg-word hero-bg-word--bottom" aria-hidden="true">
                VINTZ
              </span>

              <div className="hero-tape-wrapper" aria-hidden="true">
                <div className="hero-tape-track">
                  <span className="hero-tape-text">
                    Vintz SportWear Vintz SportWear Vintz SportWear Vintz SportWear
                  </span>
                  <span className="hero-tape-text">
                    Vintz SportWear Vintz SportWear Vintz SportWear Vintz SportWear
                  </span>
                </div>
              </div>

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

              <button
                type="button"
                className="hero-view-badge"
                onClick={flipHeroSide}
                title="Click to flip Front / Back"
              >
                {activeHeroModel.name} · {heroView === 'front' ? 'Front View' : 'Back View'}
              </button>

              <a href="#movement" className="hero-scroll">
                <img
                  src="/assets/mouse-down.svg"
                  alt=""
                  className="hero-scroll-icon"
                />
                <span className="hero-scroll-label">Scroll Down</span>
              </a>
            </div>
          </section>

          {/* SECTION 2: BUILD FOR PEOPLE TO MOVE (with sticky scroll dwell before Page 3) */}
          <div ref={moveTrackRef} id="movement" className="move-track">
            <section
              className="move-section"
              aria-label="Build For People To Move"
            >
            <h1 className="move-headline">Build For People To Move</h1>

            <div className="move-strips" aria-hidden="true">
              <div className="move-strip move-strip--top">
                <div className="move-strip-track move-strip-track--left">
                  {[...MOVE_ROW_TOP, ...MOVE_ROW_TOP, ...MOVE_ROW_TOP].map(
                    (src, idx) => (
                      <div className="move-strip-card" key={`mt-${idx}`}>
                        <img src={src} alt="" />
                      </div>
                    )
                  )}
                </div>
              </div>

              <div className="move-strip move-strip--bottom">
                <div className="move-strip-track move-strip-track--right">
                  {[...MOVE_ROW_BOTTOM, ...MOVE_ROW_BOTTOM, ...MOVE_ROW_BOTTOM].map(
                    (src, idx) => (
                      <div className="move-strip-card" key={`mb-${idx}`}>
                        <img src={src} alt="" />
                      </div>
                    )
                  )}
                </div>
              </div>
            </div>
            </section>
          </div>

          {/* SECTION 3: VINTZ SPORTWEAR / VINTZ MOTO (inside shared 3D shirt track!) */}
          <div ref={detailTrackRef} id="spec" className="detail-track">
            <section className="detail-section" aria-label="VINTZ SportWear Details">
              <div className="detail-inner">
                <div className="detail-left">
                  <h2 className="detail-heading">VINTZ SPORTWEAR</h2>

                  <div className="detail-bars" role="tablist" aria-label="VINTZ SportWear highlights">
                    {DETAIL_HOTSPOTS.map((spot) => (
                      <button
                        key={spot.id}
                        type="button"
                        role="tab"
                        aria-selected={activeDetail === spot.id}
                        className={`detail-bar ${activeDetail === spot.id ? 'active' : ''}`}
                        onClick={() => setActiveDetail(spot.id)}
                        aria-label={spot.title}
                      />
                    ))}
                  </div>

                  <div className="detail-panel" key={`panel-${activeDetail}`}>
                    {activeDetail === 1 && (
                      <div className="detail-fabric-preview">
                        <img
                          src="/assets/comfort-fabric.png"
                          alt="VINTZ heavyweight breathable cotton knit close-up"
                        />
                      </div>
                    )}

                    <h3 className="detail-subtitle">
                      {DETAIL_HOTSPOTS[activeDetail].title}
                    </h3>

                    {DETAIL_HOTSPOTS[activeDetail].text && (
                      <p className="detail-copy">
                        {DETAIL_HOTSPOTS[activeDetail].text}
                      </p>
                    )}

                    {activeDetail === 2 && (
                      <div className="detail-agility-collage">
                        {DETAIL_AGILITY_CARDS.map((src, idx) => (
                          <div
                            className={`detail-agility-card detail-agility-card--${idx + 1}`}
                            key={src}
                          >
                            <img src={src} alt="VINTZ strength and agility athlete" />
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </section>
          </div>
          </div>
        </div>

        {/* SECTION 4: OURS SPIRITS / VINTZ LOGO (sticky scroll-reveal preserved) */}
        <div ref={spiritsTrackRef} className="spirits-track">
          <section className="spirits-section" aria-label="Vintz Logo and Our Spirits">
          <img
            src="/assets/fabric-logo-bg.png"
            alt="Close-up of VINTZ white emblem printed on black fabric"
            className="spirits-bg"
          />

          <div className="spirits-inner">
            <div className="spirits-copy">
              <span className="spirits-copy-tag">
                {SPIRIT_PILLARS[activePillar].tag}
              </span>
              <p className="spirits-copy-text">
                {SPIRIT_PILLARS[activePillar].text}
              </p>
            </div>

            {/* Callout connector SVGs */}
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

            {/* Interactive Yellow Hotspots */}
            <button
              type="button"
              className={`spirits-hotspot spirits-hotspot--1 ${activePillar === 0 ? 'active' : ''}`}
              onClick={() => setActivePillar(0)}
              onMouseEnter={() => setActivePillar(0)}
              aria-label="Inspect Forward Momentum pillar"
            >
              <span className="spirits-hotspot-dot" />
            </button>

            <button
              type="button"
              className={`spirits-hotspot spirits-hotspot--2 ${activePillar === 1 ? 'active' : ''}`}
              onClick={() => setActivePillar(1)}
              onMouseEnter={() => setActivePillar(1)}
              aria-label="Inspect Precision Craft pillar"
            >
              <span className="spirits-hotspot-dot" />
            </button>

            <button
              type="button"
              className={`spirits-hotspot spirits-hotspot--3 ${activePillar === 2 ? 'active' : ''}`}
              onClick={() => setActivePillar(2)}
              onMouseEnter={() => setActivePillar(2)}
              aria-label="Inspect Collective Spirit pillar"
            >
              <span className="spirits-hotspot-dot" />
            </button>

            <h2 className="spirits-logo-title">Vintz Logo</h2>

            <div className="spirits-vertical-title" aria-hidden="true">
              <span>Ours Spirits</span>
            </div>

            {/* Right Staggered Community Gallery */}
            <div className="spirits-gallery" aria-label="VINTZ Community Athletes">
              <div className="spirits-col spirits-col--left">
                {[...LEFT_GALLERY, ...LEFT_GALLERY].map((src, idx) => (
                  <div className="spirits-card" key={`l-${idx}`}>
                    <img src={src} alt="VINTZ SportWear athlete community" />
                  </div>
                ))}
              </div>
              <div className="spirits-col spirits-col--right">
                {[...RIGHT_GALLERY, ...RIGHT_GALLERY].map((src, idx) => (
                  <div className="spirits-card" key={`r-${idx}`}>
                    <img src={src} alt="VINTZ SportWear training spirit" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
        </div>

        {/* SECTION 5: PRODUCT LINE (sticky scroll dwell) */}
        <div id="variant" className="product-track">
          <section className="product-section" aria-label="Product Line">
          <div className="product-container">
            <div className="product-header-bar">
              <p className="product-kicker">Product Line</p>

              <div className="product-tabs" role="tablist" aria-label="Select VINTZ model">
                {PRODUCT_LINE.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={productIdx === idx}
                    className={`product-tab ${productIdx === idx ? 'active' : ''}`}
                    onClick={() => selectProduct(idx)}
                  >
                    {item.tabLabel}
                  </button>
                ))}
              </div>
            </div>

            <div className="product-grid">
              <div className="product-visual">
                <button
                  type="button"
                  className="product-nav-arrow product-nav-arrow--left"
                  onClick={() => stepProduct(-1)}
                  aria-label="Previous product model"
                >
                  ‹
                </button>

                <div className="product-3d-frame">
                  <TShirtSequenceCanvas
                    sequenceBasePath={activeProduct.path}
                    switchDirection={productSwitchDir}
                    preloadPaths={PRODUCT_LINE_PATHS}
                    view={productView}
                    spinTrigger={productSpinTrigger}
                    spinDirection={productSpinDir}
                    onSideChange={setProductView}
                    onLoadProgress={(loaded, total) =>
                      setProductProgress(total > 0 ? loaded / total : 1)
                    }
                    onReadyChange={setProductRenderReady}
                  />
                </div>

                <button
                  type="button"
                  className="product-nav-arrow product-nav-arrow--right"
                  onClick={() => stepProduct(1)}
                  aria-label="Next product model"
                >
                  ›
                </button>

                <img
                  src="/assets/shadow-ellipse.svg"
                  alt=""
                  className="product-shadow"
                />
                <span className="product-drag-hint">
                  Drag 360° to Inspect · {productView === 'front' ? 'Front' : 'Back'}
                </span>
              </div>

              <div className="product-details" key={activeProduct.id}>
                <h2 className="product-name">{activeProduct.name}</h2>
                <p className="product-desc">{activeProduct.description}</p>

                <div className="product-feature-list">
                  {activeProduct.features.map((feat) => (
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

                <div className="product-price-row">
                  <span className="product-price-label">Price :</span>
                  <span className="product-price-value">{activeProduct.price}</span>
                </div>

                <button
                  type="button"
                  className="product-buy-btn"
                  onClick={() => setModalOpen(true)}
                >
                  <span className="product-buy-label--desktop">Buy Now</span>
                  <span className="product-buy-label--mobile">
                    Check Our Marketplace Now →
                  </span>
                </button>
              </div>
            </div>
          </div>
          </section>
        </div>

        {/* SECTION 6: THIS BUILD FOR PEOPLE TO MOVE (Figma 133:5, sticky dwell) */}
        <div id="marketplace" className="runner-track">
          <section
            className="runner-section"
            aria-label="This Build For People To Move"
          >
          <video
            className="runner-bg"
            src="/assets/gym-runner.mp4"
            poster="/assets/gym-runner.png"
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            aria-label="Athlete running on treadmill in gym"
          />
          <div className="runner-overlay" aria-hidden="true" />

          <div className="runner-inner">
            <div className="runner-headline-wrap">
              <h2 className="runner-headline">
                This Build For People To Move
                <img
                  src="/assets/white-logo.png"
                  alt=""
                  className="runner-inline-logo"
                />
              </h2>
            </div>

            <div className="runner-bottom">
              <img
                src="/assets/white-logo.png"
                alt="VINTZ Emblem"
                className="runner-corner-logo"
              />
              <blockquote className="runner-quote">
                “Laziness doesn&apos;t kill you instantly. it slowly steals your
                dreams until you realize it&apos;s already too late.”
                <img
                  src="/assets/white-logo.png"
                  alt=""
                  className="runner-quote-logo"
                />
              </blockquote>
            </div>
          </div>
          </section>
        </div>

        {/* SECTION 7: FOUNDER QUOTE (sticky scroll dwell) */}
        <div className="founder-track">
          <section className="founder-section" aria-label="Founder Note">
            <div className="founder-bg-grid" aria-hidden="true" />
            <div className="founder-watermark" aria-hidden="true">
              VINTZ
            </div>

            <div className="founder-top-bar" aria-hidden="true">
              <span className="founder-top-index">07 / FOUNDER&apos;S NOTE</span>
              <span className="founder-top-line" />
              <span className="founder-top-tag">
                <span className="founder-top-dot" />
                VINTZ SPORTWEAR — MANIFESTO
              </span>
            </div>

            <div className="founder-inner">
              <div className="founder-art">
                <div className="founder-art-accent" aria-hidden="true" />
                <div className="founder-art-frame" aria-hidden="true" />
                <img
                  src="/assets/founder-sketch.png"
                  alt="Founder sketch wearing VINTZ shirt"
                  className="founder-sketch"
                />
                <img
                  src="/assets/black-logo.png"
                  alt=""
                  className="founder-chest-logo"
                />
                <div className="founder-fade" aria-hidden="true" />
              </div>

              <div className="founder-quote-wrap">
                <blockquote className="founder-quote">
                  “ We didn&apos;t create Vintz just to follow trends. We built it
                  for everyone who shows up every day, pushes past limits, and
                  refuses to stand still. ”&nbsp;&nbsp;~Vintz
                </blockquote>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* SECTION 8: FOOTER (Figma 185:18 — Desktop - 35) */}
      <footer id="contact" className="footer-section">
        <div className="footer-top">
          <div className="footer-col-left">
            <h2 className="footer-title">Connect With Us</h2>
            <div className="footer-socials">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="footer-social-item"
              >
                <img src="/assets/icon-instagram.svg" alt="Instagram" />
                <span>Vintz</span>
              </a>
              <a
                href="https://tiktok.com"
                target="_blank"
                rel="noreferrer"
                className="footer-social-item"
              >
                <img src="/assets/icon-tiktok.svg" alt="TikTok" />
                <span>Vintz</span>
              </a>
              <a
                href="https://pinterest.com"
                target="_blank"
                rel="noreferrer"
                className="footer-social-item"
              >
                <img src="/assets/icon-pinterest.svg" alt="Pinterest" />
                <span>Vintz</span>
              </a>
            </div>
          </div>

          <div className="footer-col-right">
            <div className="footer-product-heading">
              <img src="/assets/icon-tshirt.svg" alt="" />
              <h2 className="footer-title">Our Product</h2>
            </div>
            <div className="footer-product-links">
              <a
                href="#variant"
                className="footer-product-link"
                onClick={() => selectProduct(1)}
              >
                Sleveless T-Shirt
              </a>
              <a
                href="#variant"
                className="footer-product-link"
                onClick={() => selectProduct(0)}
              >
                T-Shirt 1
              </a>
              <a
                href="#variant"
                className="footer-product-link"
                onClick={() => selectProduct(2)}
              >
                T-Shirt
              </a>
            </div>
          </div>
        </div>

        <div className="footer-center-brand" aria-hidden="true">
          <p className="footer-tagline">COMFORTABLE &amp; AFFORDABLE</p>
          <span className="footer-watermark">VINTZ</span>
          <img
            src="/assets/white-logo.png"
            alt=""
            className="footer-giant-logo"
          />
        </div>

        <div className="footer-bottom">
          <a href="#contact" className="footer-bottom-link">
            Privacy &amp; Policy
          </a>
          <a
            href="mailto:collab@vintzsportwear.com"
            className="footer-bottom-link"
          >
            Collaboration
          </a>
        </div>
      </footer>

      <MarketplaceModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        productName={activeProduct.name}
        productPrice={activeProduct.price}
      />
    </div>
  );
}
