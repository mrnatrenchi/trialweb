import { useEffect, useState } from 'react';
import { SHOWCASE_BLUEPRINTS, type CaseStudyBlueprint } from '../../data/showcase';
import { Badge } from '../ui/Badge';
import { Container } from '../ui/Container';
import { PlaceholderNotice } from '../ui/PlaceholderNotice';
import { Reveal } from '../ui/Reveal';
import { SectionHeader } from '../ui/SectionHeader';
import styles from './ShowcaseSection.module.css';

export function ShowcaseSection() {
  const [activeCase, setActiveCase] = useState<CaseStudyBlueprint | null>(null);

  useEffect(() => {
    if (!activeCase) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveCase(null);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeCase]);

  return (
    <section id="work" className={styles.section} aria-labelledby="work-heading">
      <Container>
        <Reveal>
          <SectionHeader
            headingId="work-heading"
            index="04"
            eyebrow="Selected Work & Build Showcase"
            title="Architecture ledgers—ready for shipped 4PATH builds."
            lead="We do not publish fabricated case studies or vanity numbers. Each blueprint below is structured to document real client systems by problem, architectural decision, and verified outcome."
          />
        </Reveal>

        <Reveal delayMs={60}>
          <div className={styles.integrityBanner} role="note">
            <span className={styles.bannerCode}>DATA SLOT NOTICE</span>
            <p className={styles.bannerText}>
              Case-study entries use explicit <code>[INSERT REAL PROJECT]</code> and{' '}
              <code>[INSERT REAL METRIC]</code> markers in <code>src/data/showcase.ts</code> so
              verified 4PATH builds drop directly into the production layout.
            </p>
          </div>
        </Reveal>

        {/* Reference-Style 3-Column Staggered Card Grid */}
        <div className={styles.staggerGrid}>
          {SHOWCASE_BLUEPRINTS.map((item, idx) => {
            const isMiddle = idx === 1;
            const delay = (idx * 60) as 0 | 60 | 120;

            return (
              <Reveal
                key={item.id}
                delayMs={delay}
                className={`${styles.cardReveal} ${isMiddle ? styles.cardOffset : ''}`.trim()}
              >
                <article className={styles.caseCard}>
                  <div className={styles.cardTopMeta}>
                    <span className={styles.caseCode}>{item.code}</span>
                    <span className={styles.caseCategory}>{item.category}</span>
                  </div>

                  {/* Inset Rounded Topology Preview Stage */}
                  <div className={styles.previewStage}>
                    <div className={styles.stageHeader}>
                      <span className={styles.stageLabel}>SYSTEM TOPOLOGY</span>
                      <span className={styles.stageStatus}>4 NODES</span>
                    </div>
                    <ol className={styles.nodeFlow} aria-label="System architecture flow">
                      {item.diagramNodes.map((node, nodeIdx) => (
                        <li key={node} className={styles.nodeItem}>
                          <span className={styles.nodeStep}>0{nodeIdx + 1}</span>
                          <span className={styles.nodeName}>{node}</span>
                        </li>
                      ))}
                    </ol>
                  </div>

                  <div className={styles.cardBody}>
                    <div className={styles.titleRow}>
                      <h3 className={styles.projectTitle}>
                        <PlaceholderNotice label={item.projectTitle} />
                      </h3>
                      <span className={styles.cornerArrow} aria-hidden="true">
                        &#8599;
                      </span>
                    </div>

                    <p className={styles.problemExcerpt}>{item.problemStatement}</p>

                    <div className={styles.stackRow}>
                      {item.stackTags.map((tag) => (
                        <Badge key={tag} tone="default">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className={styles.cardFooter}>
                    <button
                      type="button"
                      className={styles.inspectBtn}
                      onClick={() => setActiveCase(item)}
                    >
                      <span>Inspect Blueprint</span>
                      <span className={styles.inspectCircle} aria-hidden="true">
                        &#8599;
                      </span>
                    </button>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </Container>

      {/* Reference-Style Architecture Case Study Modal */}
      {activeCase && (
        <div
          className={styles.modalBackdrop}
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-modal-title"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setActiveCase(null);
            }
          }}
        >
          <div className={styles.modalDialog}>
            <div className={styles.modalHeader}>
              <div className={styles.modalMeta}>
                <span className={styles.modalCode}>{activeCase.code}</span>
                <Badge tone="accent">{activeCase.statusTag}</Badge>
              </div>
              <button
                type="button"
                className={styles.modalClose}
                aria-label="Close architecture blueprint"
                onClick={() => setActiveCase(null)}
              >
                &times;
              </button>
            </div>

            <div className={styles.modalBody}>
              <p className={styles.modalCategory}>{activeCase.category}</p>
              <h3 id="case-modal-title" className={styles.modalTitle}>
                <PlaceholderNotice label={activeCase.projectTitle} />
              </h3>
              <p className={styles.modalClient}>
                <span className={styles.fieldLabel}>Domain / Client:</span>{' '}
                <PlaceholderNotice label={activeCase.clientLabel} />
              </p>

              <div className={styles.modalNarrative}>
                <div className={styles.narrativeBox}>
                  <h4 className={styles.fieldLabel}>01 // Problem</h4>
                  <p className={styles.narrativeText}>{activeCase.problemStatement}</p>
                </div>
                <div className={styles.narrativeBox}>
                  <h4 className={styles.fieldLabel}>02 // System Architecture</h4>
                  <p className={styles.narrativeText}>{activeCase.architectureSummary}</p>
                </div>
              </div>

              <div className={styles.modalMetrics}>
                {activeCase.outcomeMetrics.map((metric) => (
                  <div key={metric.label} className={styles.metricBox}>
                    <span className={styles.fieldLabel}>{metric.label}</span>
                    <PlaceholderNotice label={metric.value} />
                  </div>
                ))}
              </div>

              <div className={styles.modalTopology}>
                <p className={styles.fieldLabel}>System Topology Flow</p>
                <ol className={styles.modalFlowList}>
                  {activeCase.diagramNodes.map((node, idx) => (
                    <li key={node} className={styles.modalFlowNode}>
                      <span className={styles.nodeStep}>0{idx + 1}</span>
                      <span>{node}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className={styles.modalStack}>
                <span className={styles.fieldLabel}>Reference Stack</span>
                <div className={styles.stackRow}>
                  {activeCase.stackTags.map((tag) => (
                    <Badge key={tag} tone="accent">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
