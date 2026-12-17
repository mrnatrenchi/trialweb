import { useRef, useState } from 'react';
import { SERVICE_PRACTICES } from '../../data/services';
import { handleTablistKeyDown } from '../../hooks/useTablistKeyboard';
import { scrollToElementById } from '../../utils/scroll';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { Container } from '../ui/Container';
import styles from './HeroSection.module.css';

interface HeroSectionProps {
  onSelectTrackForDiscovery: (trackId: string) => void;
}

const DISCIPLINES = [
  {
    code: 'STD-01',
    label: 'Strict TypeScript & explicit API contracts',
  },
  {
    code: 'STD-02',
    label: 'Weekly verifiable staging builds',
  },
  {
    code: 'STD-03',
    label: '100% repository, infra, and IP ownership',
  },
];

export function HeroSection({ onSelectTrackForDiscovery }: HeroSectionProps) {
  const [selectedId, setSelectedId] = useState<string>(SERVICE_PRACTICES[0].id);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const activeIndex = Math.max(
    0,
    SERVICE_PRACTICES.findIndex((practice) => practice.id === selectedId),
  );
  const activePractice = SERVICE_PRACTICES[activeIndex] ?? SERVICE_PRACTICES[0];

  const handleScopeSelected = () => {
    onSelectTrackForDiscovery(activePractice.id);
    scrollToElementById('discovery');
  };

  const handleJumpToPractice = (trackId: string) => {
    setSelectedId(trackId);
    onSelectTrackForDiscovery(trackId);
    scrollToElementById('services');
  };

  return (
    <section id="top" className={styles.hero} aria-labelledby="hero-heading">
      <Container>
        {/* Centered Reference-Style Editorial Hero Header */}
        <div className={styles.centerStack}>
          <div className={styles.kicker}>
            <span className={styles.kickerDot} aria-hidden="true" />
            <span className={styles.kickerIndex}>4PATH</span>
            <span className={styles.kickerSlash} aria-hidden="true" />
            <span className={styles.kickerLabel}>Software Development &amp; Architecture</span>
          </div>

          <h1 id="hero-heading" className={styles.headline}>
            Software engineered for teams that ship to last.
          </h1>

          <p className={styles.lead}>
            We design and build custom web applications, mobile software, developer tools, and
            durable backend systems—grounded in explicit architecture, automated testing, and
            clean handoffs your engineers can own from day one.
          </p>

          <div className={styles.ctaRow}>
            <Button href="#discovery" variant="primary" size="lg" withArrow>
              Scope a Technical Build
            </Button>
            <Button href="#process" variant="secondary" size="lg" withArrow arrowSymbol="↓">
              Inspect Our Process
            </Button>
          </div>

          <ul className={styles.standardsStrip} aria-label="4PATH engineering standards">
            {DISCIPLINES.map((item) => (
              <li key={item.code} className={styles.standardPill}>
                <span className={styles.standardCode}>{item.code}</span>
                <span className={styles.standardLabel}>{item.label}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Interactive Structural Delivery Spec Stage (Solid #00094F — Zero Gradients) */}
        <aside className={styles.specStage} aria-label="Interactive delivery specification">
          <div className={styles.specHeader}>
            <div className={styles.specTitleGroup}>
              <span className={styles.liveDot} aria-hidden="true" />
              <span className={styles.specHeading}>DELIVERY SPEC // 4-TRACK MATRIX</span>
            </div>

            <div
              className={styles.trackPillTabs}
              role="tablist"
              aria-label="Inspect 4PATH engineering tracks"
            >
              {SERVICE_PRACTICES.map((practice, idx) => {
                const isSelected = practice.id === activePractice.id;
                return (
                  <button
                    key={practice.id}
                    ref={(el) => {
                      tabRefs.current[idx] = el;
                    }}
                    type="button"
                    role="tab"
                    id={`hero-tab-${practice.id}`}
                    aria-selected={isSelected}
                    aria-controls={`hero-panel-${practice.id}`}
                    tabIndex={isSelected ? 0 : -1}
                    className={`${styles.trackTab} ${isSelected ? styles.trackTabActive : ''}`.trim()}
                    onClick={() => setSelectedId(practice.id)}
                    onKeyDown={(event) =>
                      handleTablistKeyDown(event, {
                        count: SERVICE_PRACTICES.length,
                        currentIndex: idx,
                        onSelectIndex: (nextIdx) => setSelectedId(SERVICE_PRACTICES[nextIdx].id),
                        getTabElementByIndex: (nextIdx) => tabRefs.current[nextIdx],
                      })
                    }
                  >
                    <span className={styles.tabCode}>{practice.code.replace('PATH-', '')}</span>
                    <span>{practice.shortLabel}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div
            key={activePractice.id}
            role="tabpanel"
            id={`hero-panel-${activePractice.id}`}
            aria-labelledby={`hero-tab-${activePractice.id}`}
            className={styles.specBody}
          >
            <div className={styles.specColPrimary}>
              <span className={styles.specCodeTag}>{activePractice.code}</span>
              <h2 className={styles.specTitle}>{activePractice.title}</h2>
              <p className={styles.specSummary}>{activePractice.summary}</p>
              <div className={styles.artifactRow}>
                {activePractice.handoffArtifacts.map((artifact) => (
                  <Badge key={artifact} tone="inverse">
                    {artifact}
                  </Badge>
                ))}
              </div>
            </div>

            <div className={styles.specColDeliverables}>
              <p className={styles.specLabel}>Concrete Deliverables</p>
              <ul className={styles.deliverableList}>
                {activePractice.deliverables.map((item, idx) => (
                  <li key={item} className={styles.deliverableItem}>
                    <span className={styles.itemNum}>0{idx + 1}</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className={styles.specFooter}>
                <span className={styles.scopeNote}>{activePractice.typicalScope}</span>
                <Button variant="inverse" size="sm" withArrow onClick={handleScopeSelected}>
                  Scope {activePractice.code}
                </Button>
              </div>
            </div>
          </div>
        </aside>

        {/* Reference-Style Bottom Practice Anchor Strip */}
        <div className={styles.anchorStripWrap}>
          <p className={styles.anchorCaption}>CORE ENGINEERING PRACTICES</p>
          <div className={styles.anchorStrip}>
            {SERVICE_PRACTICES.map((practice) => (
              <button
                key={practice.id}
                type="button"
                className={`${styles.anchorItem} ${selectedId === practice.id ? styles.anchorItemActive : ''}`.trim()}
                onClick={() => handleJumpToPractice(practice.id)}
              >
                <span className={styles.anchorCode}>{practice.code}</span>
                <span className={styles.anchorTitle}>{practice.shortLabel}</span>
                <span className={styles.anchorSub}>{practice.typicalScope.split(',')[0]}</span>
              </button>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
