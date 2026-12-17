import { NAV_ITEMS, SITE_META } from '../../data/navigation';
import { SERVICE_PRACTICES } from '../../data/services';
import { scrollToElementById, scrollToTop } from '../../utils/scroll';
import { BrandLogo } from '../ui/BrandLogo';
import { Container } from '../ui/Container';
import { PlaceholderNotice } from '../ui/PlaceholderNotice';
import styles from './Footer.module.css';

interface FooterProps {
  onSelectTrack?: (trackId: string) => void;
}

export function Footer({ onSelectTrack }: FooterProps) {
  const handlePracticeClick = (trackId: string) => {
    onSelectTrack?.(trackId);
    scrollToElementById('services');
  };

  return (
    <footer className={styles.footer}>
      <Container>
        <div className={styles.topGrid}>
          <div className={styles.brandCol}>
            <a href="#top" className={styles.brandLink} aria-label="4PATH back to top">
              <BrandLogo height={34} />
            </a>
            <p className={styles.tagline}>{SITE_META.tagline}</p>
            <button type="button" onClick={scrollToTop} className={styles.backToTopPill}>
              <span>Back to top</span>
              <span className={styles.pillCircle} aria-hidden="true">
                &uarr;
              </span>
            </button>
          </div>

          <div className={styles.linkCol}>
            <h2 className={styles.colHeading}>Navigation</h2>
            <ul className={styles.linkList}>
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a href={item.href} className={styles.link}>
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="#discovery" className={styles.link}>
                  Technical Discovery
                </a>
              </li>
            </ul>
          </div>

          <div className={styles.linkCol}>
            <h2 className={styles.colHeading}>Practices</h2>
            <ul className={styles.linkList}>
              {SERVICE_PRACTICES.map((practice) => (
                <li key={practice.id}>
                  <button
                    type="button"
                    className={styles.link}
                    onClick={() => handlePracticeClick(practice.id)}
                  >
                    <span className={styles.practiceCode}>{practice.code}</span>
                    <span>{practice.shortLabel}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.linkCol}>
            <h2 className={styles.colHeading}>Location &amp; Contact</h2>
            <div className={styles.statusPill}>
              <span className={styles.statusDot} aria-hidden="true" />
              <span>Engineering Studio Active</span>
            </div>
            <dl className={styles.metaList}>
              <div className={styles.metaRow}>
                <dt>Direct</dt>
                <dd>
                  <PlaceholderNotice label={SITE_META.contactEmailPlaceholder} />
                </dd>
              </div>
              <div className={styles.metaRow}>
                <dt>Base</dt>
                <dd>
                  <PlaceholderNotice label={SITE_META.locationPlaceholder} />
                </dd>
              </div>
              <div className={styles.metaRow}>
                <dt>GitHub</dt>
                <dd>
                  <PlaceholderNotice label={SITE_META.githubPlaceholder} />
                </dd>
              </div>
              <div className={styles.metaRow}>
                <dt>LinkedIn</dt>
                <dd>
                  <PlaceholderNotice label={SITE_META.linkedinPlaceholder} />
                </dd>
              </div>
            </dl>
          </div>
        </div>

        <div className={styles.bottomBar}>
          <p className={styles.copyright}>
            &copy; {SITE_META.copyrightYear} {SITE_META.companyName}. Engineered with strict
            TypeScript &amp; semantic design tokens.
          </p>
          <span className={styles.editionTag}>4-TRACK SYSTEMS ARCHITECTURE</span>
        </div>
      </Container>
    </footer>
  );
}
