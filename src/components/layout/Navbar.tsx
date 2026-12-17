import { useEffect, useRef, useState } from 'react';
import { NAV_ITEMS } from '../../data/navigation';
import { useActiveSection } from '../../hooks/useActiveSection';
import { useScrollProgress } from '../../hooks/useScrollProgress';
import { scrollToTop } from '../../utils/scroll';
import { BrandLogo } from '../ui/BrandLogo';
import { Button } from '../ui/Button';
import { Container } from '../ui/Container';
import styles from './Navbar.module.css';

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleBtnRef = useRef<HTMLButtonElement | null>(null);
  const activeSection = useActiveSection(SECTION_IDS);
  const { progress, scrolled, headerHidden, showBackToTop } = useScrollProgress();

  // Auto-close mobile drawer when resizing above mobile breakpoint
  useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 901px)');
    const onBreakpointChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setMenuOpen(false);
      }
    };
    mediaQuery.addEventListener('change', onBreakpointChange);
    return () => mediaQuery.removeEventListener('change', onBreakpointChange);
  }, []);

  // Escape closes drawer and returns focus to toggle button
  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        toggleBtnRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  // Lock body scroll only while mobile drawer is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const isHeaderHidden = headerHidden && !menuOpen;

  return (
    <>
      <header
        className={`${styles.header} ${scrolled ? styles.scrolled : ''} ${isHeaderHidden ? styles.hidden : ''}`.trim()}
      >
        <Container>
          <div className={styles.inner}>
            <a href="#top" className={styles.brand} aria-label="4PATH home">
              <BrandLogo height={30} />
            </a>

            <nav className={styles.desktopNav} aria-label="Primary navigation">
              <ul className={styles.navPill}>
                {NAV_ITEMS.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <li key={item.id}>
                      <a
                        href={item.href}
                        className={`${styles.navLink} ${isActive ? styles.active : ''}`.trim()}
                        aria-current={isActive ? 'location' : undefined}
                      >
                        {item.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className={styles.actions}>
              <Button
                href="#discovery"
                variant="primary"
                size="sm"
                withArrow
                className={styles.desktopCta}
              >
                Scope a Build
              </Button>

              <button
                ref={toggleBtnRef}
                type="button"
                className={styles.menuToggle}
                aria-expanded={menuOpen}
                aria-controls="mobile-nav-drawer"
                aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                onClick={() => setMenuOpen((prev) => !prev)}
              >
                <span className={styles.menuLabel}>{menuOpen ? 'Close' : 'Menu'}</span>
                <span className={styles.menuLines} aria-hidden="true">
                  <span className={`${styles.line} ${menuOpen ? styles.lineTopOpen : ''}`} />
                  <span className={`${styles.line} ${menuOpen ? styles.lineBotOpen : ''}`} />
                </span>
              </button>
            </div>
          </div>
        </Container>

        {/* Solid 4PATH cobalt scroll progress hairline */}
        <div className={styles.progressTrack} aria-hidden="true">
          <div
            className={styles.progressFill}
            style={{ transform: `scaleX(${progress / 100})` }}
          />
        </div>

        {/* Right-aligned reference-style capsule mobile drawer */}
        <div
          id="mobile-nav-drawer"
          className={styles.mobileBackdrop}
          hidden={!menuOpen}
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setMenuOpen(false);
            }
          }}
        >
          <div className={styles.mobileDrawer}>
            <nav aria-label="Mobile navigation" className={styles.mobileNav}>
              <ul className={styles.mobileList}>
                {NAV_ITEMS.map((item, idx) => {
                  const isActive = activeSection === item.id;
                  return (
                    <li key={item.id}>
                      <a
                        href={item.href}
                        className={`${styles.mobileLink} ${isActive ? styles.mobileLinkActive : ''}`.trim()}
                        aria-current={isActive ? 'location' : undefined}
                        onClick={() => setMenuOpen(false)}
                      >
                        <span className={styles.mobileIndex}>0{idx + 1}</span>
                        <span>{item.label}</span>
                      </a>
                    </li>
                  );
                })}
              </ul>
              <div className={styles.mobileCtaWrap}>
                <Button
                  href="#discovery"
                  variant="primary"
                  size="md"
                  withArrow
                  className={styles.mobileCta}
                  onClick={() => setMenuOpen(false)}
                >
                  Scope a Build
                </Button>
              </div>
            </nav>
          </div>
        </div>
      </header>

      <button
        type="button"
        className={`${styles.backToTopFab} ${showBackToTop && !menuOpen ? styles.backToTopVisible : ''}`.trim()}
        onClick={scrollToTop}
        aria-label="Back to top"
        tabIndex={showBackToTop && !menuOpen ? 0 : -1}
      >
        <span className={styles.fabLabel}>Top</span>
        <span className={styles.fabCircle} aria-hidden="true">
          &uarr;
        </span>
      </button>
    </>
  );
}
