import { SERVICE_PRACTICES } from '../../data/services';
import { scrollToElementById } from '../../utils/scroll';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { Container } from '../ui/Container';
import { Reveal } from '../ui/Reveal';
import { SectionHeader } from '../ui/SectionHeader';
import styles from './ServicesSection.module.css';

interface ServicesSectionProps {
  selectedTrack: string;
  onSelectTrackForDiscovery: (trackId: string) => void;
}

export function ServicesSection({
  selectedTrack,
  onSelectTrackForDiscovery,
}: ServicesSectionProps) {
  const handleSelect = (trackId: string) => {
    onSelectTrackForDiscovery(trackId);
    scrollToElementById('discovery');
  };

  return (
    <section id="services" className={styles.section} aria-labelledby="services-heading">
      <Container>
        <Reveal>
          <SectionHeader
            headingId="services-heading"
            index="01"
            eyebrow="Core Engineering Services"
            title="Four focused practices. Built to hold up under real use."
            lead="We work where software quality determines business velocity—from customer-facing applications to the developer tooling and backend foundations beneath them."
          />
        </Reveal>

        <div className={styles.bentoGrid}>
          {SERVICE_PRACTICES.map((practice, idx) => {
            const isSelected = selectedTrack === practice.id;
            const delay = (idx % 2 === 0 ? 0 : 120) as 0 | 120;
            const numeral = practice.code.replace('PATH-', '');

            return (
              <Reveal key={practice.id} delayMs={delay} className={styles.cardReveal}>
                <article
                  className={`${styles.card} ${isSelected ? styles.cardSelected : ''}`.trim()}
                >
                  <div className={styles.cardTopRow}>
                    <span className={styles.codeTile} aria-hidden="true">
                      {numeral}
                    </span>
                    <div className={styles.cardMetaRight}>
                      <span className={styles.categoryPill}>{practice.shortLabel}</span>
                      <span className={styles.indexNum}>{practice.code}</span>
                    </div>
                  </div>

                  <div className={styles.cardIntro}>
                    <h3 className={styles.title}>{practice.title}</h3>
                    <p className={styles.summary}>{practice.summary}</p>
                  </div>

                  <div className={styles.contextBlock}>
                    <p className={styles.subLabel}>When teams hire us</p>
                    <p className={styles.contextText}>{practice.problemSolved}</p>
                  </div>

                  <div className={styles.pillGroup}>
                    {practice.deliverables.map((item) => (
                      <span key={item} className={styles.capabilityPill}>
                        {item}
                      </span>
                    ))}
                  </div>

                  <div className={styles.artifactsRow}>
                    <span className={styles.artifactsLabel}>Handoff:</span>
                    {practice.handoffArtifacts.map((artifact) => (
                      <Badge key={artifact} tone="accent">
                        {artifact}
                      </Badge>
                    ))}
                  </div>

                  <div className={styles.cardCtaDivider}>
                    <button
                      type="button"
                      className={styles.pillCtaBar}
                      onClick={() => handleSelect(practice.id)}
                    >
                      <span>Scope {practice.shortLabel}</span>
                      <span className={styles.ctaCircle} aria-hidden="true">
                        &#8599;
                      </span>
                    </button>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Reference-Style Bottom Structural Callout Banner */}
        <Reveal delayMs={120}>
          <div className={styles.calloutBanner}>
            <div className={styles.calloutCopy}>
              <h3 className={styles.calloutTitle}>
                Need a custom architecture review or cross-track engineering build?
              </h3>
              <p className={styles.calloutLead}>
                Share your system constraints directly with engineering leadership and leave with a
                concrete milestone blueprint.
              </p>
            </div>
            <Button href="#discovery" variant="inverse" size="lg" withArrow>
              Start a Project
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
