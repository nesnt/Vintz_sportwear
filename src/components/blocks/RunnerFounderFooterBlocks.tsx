import { useEffect, useRef, useState } from 'react';
import { useCatalog } from '../../context/CatalogContext';

/* ===========================
   NAVBAR SHELL (Root Layout)
=========================== */
export interface NavLinkItem {
  label: string;
  href: string;
}

export interface NavbarShellProps {
  brandName: string;
  logoSrc: string;
  showCta: boolean;
  ctaLabel: string;
  navLinks: NavLinkItem[];
  showNavbar: boolean;
  isEditing?: boolean;
}

export function NavbarShell({
  brandName,
  logoSrc,
  showCta,
  ctaLabel,
  navLinks,
  showNavbar,
  isEditing = false,
}: NavbarShellProps) {
  const catalog = useCatalog();
  const [scrolled, setScrolled] = useState(false);
  const [navbarHidden, setNavbarHidden] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    if (isEditing || !showNavbar) return;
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
  }, [isEditing, showNavbar]);

  if (!showNavbar) return null;

  return (
    <>
      <header
        className={`navbar ${scrolled ? 'scrolled' : ''} ${navbarHidden && !isEditing ? 'navbar-hidden' : ''}`}
        style={isEditing ? { position: 'relative' } : undefined}
      >
        <a href="#home" className="navbar-brand" aria-label={`${brandName} Home`}>
          {logoSrc && (
            <img
              src={logoSrc}
              alt={`${brandName} Logo`}
              className="navbar-logo"
            />
          )}
          {brandName && <span className="navbar-wordmark">{brandName}</span>}
        </a>

        <nav className="navbar-links" aria-label="Primary Navigation">
          {(navLinks ?? []).map((link, idx) => (
            <a
              key={`${link.label}-${idx}`}
              href={link.href}
              className="navbar-link"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="navbar-actions">
          <button
            type="button"
            className="navbar-menu-btn"
            aria-label={
              mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'
            }
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
          >
            {mobileMenuOpen ? (
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M6 6L18 18M18 6L6 18"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
              </svg>
            ) : (
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M4 7H20M4 12H20M4 17H20"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
              </svg>
            )}
          </button>

          {showCta && (
            <button
              type="button"
              className="navbar-cta"
              onClick={() => {
                setMobileMenuOpen(false);
                if (!isEditing) {
                  catalog?.openMarketplace();
                }
              }}
            >
              {ctaLabel}
            </button>
          )}
        </div>
      </header>

      {mobileMenuOpen && !isEditing && (
        <div
          className="mobile-nav-backdrop"
          onClick={() => setMobileMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      {!isEditing && (
        <nav
          id="mobile-nav-drawer"
          className={`mobile-nav-drawer ${mobileMenuOpen ? 'open' : ''}`}
          aria-label="Mobile Navigation"
          aria-hidden={!mobileMenuOpen}
        >
          {(navLinks ?? []).map((link, idx) => (
            <a
              key={`mob-${link.label}-${idx}`}
              href={link.href}
              className="mobile-nav-link"
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          {showCta && (
            <button
              type="button"
              className="mobile-nav-cta"
              onClick={() => {
                setMobileMenuOpen(false);
                catalog?.openMarketplace();
              }}
            >
              {ctaLabel}
            </button>
          )}
        </nav>
      )}
    </>
  );
}

/* ===========================
   SECTION 6: RUNNER VIDEO
=========================== */
export interface RunnerVideoBlockProps {
  headline: string;
  showQuote: boolean;
  quote: string;
  videoSrc: string;
  posterSrc: string;
  isEditing?: boolean;
}

export function RunnerVideoBlock({
  headline,
  showQuote,
  quote,
  videoSrc,
  posterSrc,
  isEditing = false,
}: RunnerVideoBlockProps) {
  return (
    <div
      id="marketplace"
      className={`runner-track ${isEditing ? 'puck-editing-compact' : ''}`}
    >
      <section className="runner-section" aria-label={headline}>
        {isEditing ? (
          <img
            className="runner-bg"
            src={posterSrc || '/assets/gym-runner.png'}
            alt="Athlete running preview"
          />
        ) : (
          <video
            className="runner-bg"
            src={videoSrc || '/assets/gym-runner.mp4'}
            poster={posterSrc || '/assets/gym-runner.png'}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            aria-label="Athlete running on treadmill in gym"
          />
        )}
        <div className="runner-overlay" aria-hidden="true" />

        <div className="runner-inner">
          {headline && (
            <div className="runner-headline-wrap">
              <h2 className="runner-headline">
                {headline}
                <img
                  src="/assets/white-logo.png"
                  alt=""
                  className="runner-inline-logo"
                />
              </h2>
            </div>
          )}

          {showQuote && quote && (
            <div className="runner-bottom">
              <img
                src="/assets/white-logo.png"
                alt="VINTZ Emblem"
                className="runner-corner-logo"
              />
              <blockquote className="runner-quote">
                {quote}
                <img
                  src="/assets/white-logo.png"
                  alt=""
                  className="runner-quote-logo"
                />
              </blockquote>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

/* ===========================
   SECTION 7: FOUNDER NOTE
=========================== */
export interface FounderNoteBlockProps {
  showTopBar: boolean;
  topIndex: string;
  topTag: string;
  watermark: string;
  showSketchArt: boolean;
  sketchImage: string;
  quote: string;
  isEditing?: boolean;
}

export function FounderNoteBlock({
  showTopBar,
  topIndex,
  topTag,
  watermark,
  showSketchArt,
  sketchImage,
  quote,
  isEditing = false,
}: FounderNoteBlockProps) {
  return (
    <div
      className={`founder-track ${isEditing ? 'puck-editing-compact' : ''}`}
    >
      <section className="founder-section" aria-label="Founder Note">
        <div className="founder-bg-grid" aria-hidden="true" />
        {watermark && (
          <div className="founder-watermark" aria-hidden="true">
            {watermark}
          </div>
        )}

        {showTopBar && (
          <div className="founder-top-bar" aria-hidden="true">
            <span className="founder-top-index">{topIndex}</span>
            <span className="founder-top-line" />
            <span className="founder-top-tag">
              <span className="founder-top-dot" />
              {topTag}
            </span>
          </div>
        )}

        <div className="founder-inner">
          {showSketchArt && (
            <div className="founder-art">
              <div className="founder-art-accent" aria-hidden="true" />
              <div className="founder-art-frame" aria-hidden="true" />
              <img
                src={sketchImage || '/assets/founder-sketch.png'}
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
          )}

          {quote && (
            <div className="founder-quote-wrap">
              <blockquote className="founder-quote">{quote}</blockquote>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

/* ===========================
   SECTION 8: FOOTER
=========================== */
export interface SocialItem {
  label: string;
  url: string;
  iconSrc: string;
}

export interface FooterProductLinkItem {
  label: string;
  href: string;
}

export interface FooterBlockProps {
  connectTitle: string;
  socials: SocialItem[];
  productHeading: string;
  productLinks: FooterProductLinkItem[];
  showCenterBrand: boolean;
  tagline: string;
  watermark: string;
  collabEmail: string;
}

export function FooterBlock({
  connectTitle,
  socials,
  productHeading,
  productLinks,
  showCenterBrand,
  tagline,
  watermark,
  collabEmail,
}: FooterBlockProps) {
  return (
    <footer id="contact" className="footer-section">
      <div className="footer-top">
        {((socials ?? []).length > 0 || connectTitle) && (
          <div className="footer-col-left">
            {connectTitle && <h2 className="footer-title">{connectTitle}</h2>}
            <div className="footer-socials">
              {(socials ?? []).map((soc, idx) => (
                <a
                  key={`${soc.label}-${idx}`}
                  href={soc.url}
                  target="_blank"
                  rel="noreferrer"
                  className="footer-social-item"
                >
                  <img src={soc.iconSrc} alt={soc.label} />
                  <span>{soc.label}</span>
                </a>
              ))}
            </div>
          </div>
        )}

        {((productLinks ?? []).length > 0 || productHeading) && (
          <div className="footer-col-right">
            {productHeading && (
              <div className="footer-product-heading">
                <img src="/assets/icon-tshirt.svg" alt="" />
                <h2 className="footer-title">{productHeading}</h2>
              </div>
            )}
            <div className="footer-product-links">
              {(productLinks ?? []).map((plink, idx) => (
                <a
                  key={`${plink.label}-${idx}`}
                  href={plink.href}
                  className="footer-product-link"
                >
                  {plink.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </div>

      {showCenterBrand && (
        <div className="footer-center-brand" aria-hidden="true">
          {tagline && <p className="footer-tagline">{tagline}</p>}
          {watermark && <span className="footer-watermark">{watermark}</span>}
          <img
            src="/assets/white-logo.png"
            alt=""
            className="footer-giant-logo"
          />
        </div>
      )}

      <div className="footer-bottom">
        <a href="#contact" className="footer-bottom-link">
          Privacy &amp; Policy
        </a>
        {collabEmail && (
          <a href={`mailto:${collabEmail}`} className="footer-bottom-link">
            Collaboration
          </a>
        )}
      </div>
    </footer>
  );
}
