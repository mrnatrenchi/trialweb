import { useState } from 'react';
import { PROCESS_STAGES } from '../../data/process';
import { Badge } from '../ui/Badge';
import { Container } from '../ui/Container';
import { Reveal } from '../ui/Reveal';
import { SectionHeader } from '../ui/SectionHeader';
import styles from './ProcessSection.module.css';

const STAGE_TAGS = ['Architecture', 'Vertical Slice', 'Production', 'Handoff'];

export function ProcessSection() {
  const [expandedId, setExpandedId] = useState<string>(PROCESS_STAGES[0].id);
  const [expandAll, setExpandAll] = useState<boolean>(false);

  const toggleStage = (id: string) => {
    if (expandAll) {
      setExpandAll(false);
      setExpandedId(id);
      return;
    }
    setExpandedId((prev) => (prev === id ? '' : id));
  };

  return (
    <section id="process" className={styles.section} aria-labelledby="process-heading">
      <Container>
        <Reveal>
          <SectionHeader
            headingId="process-heading"
            index="02"
            eyebrow="How 4PATH Builds"
            title="Explicit architecture before feature code."
            lead="Every engagement runs on the same four-stage engineering sequence—making scope, trade-offs, and weekly progress inspectable inside running software."
          />
        </Reveal>

        <Reveal delayMs={60}>
          <div className={styles.toolbar}>
            <div className={styles.quickPills} role="group" aria-label="Jump to delivery phase">
              {PROCESS_STAGES.map((stage) => {
                const isActive = !expandAll && expandedId === stage.id;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    aria-pressed={isActive}
                    className={`${styles.quickPill} ${isActive ? styles.quickPillActive : ''}`.trim()}
                    onClick={() => {
                      setExpandAll(false);
                      setExpandedId(stage.id);
                    }}
                  >
                    <span>Phase {stage.step}</span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              className={styles.expandToggle}
              aria-pressed={expandAll}
              onClick={() => setExpandAll((prev) => !prev)}
            >
              {expandAll ? 'Focus single phase' : 'Expand all phases'}
            </button>
          </div>
        </Reveal>

        {/* Reference-Style Asymmetric Vertical Timeline */}
        <ol className={styles.timeline}>
          {PROCESS_STAGES.map((stage, idx) => {
            const isOpen = expandAll || expandedId === stage.id;
            const stageTag = STAGE_TAGS[idx] ?? `Stage ${stage.step}`;

            return (
              <Reveal key={stage.id} delayMs={(Math.min(idx, 3) * 60) as 0 | 60 | 120 | 180}>
                <li className={`${styles.entry} ${isOpen ? styles.entryActive : ''}`.trim()}>
                  {/* Left Rail */}
                  <div className={styles.leftRail}>
                    <span className={styles.phaseRange}>PHASE {stage.step} / 04</span>
                    <span className={styles.phaseTag}>{stageTag}</span>
                  </div>

                  {/* Center Spine & Hollow Ring Marker */}
                  <div className={styles.spineCol} aria-hidden="true">
                    <span className={styles.nodeRing} />
                    {idx < PROCESS_STAGES.length - 1 && <span className={styles.spineLine} />}
                  </div>

                  {/* Right Content Card */}
                  <div className={styles.contentCard}>
                    <button
                      type="button"
                      className={styles.cardTrigger}
                      aria-expanded={isOpen}
                      aria-controls={`process-details-${stage.id}`}
                      onClick={() => toggleStage(stage.id)}
                    >
                      <div className={styles.cardHeadCopy}>
                        <div className={styles.mobilePhaseMeta}>
                          <span className={styles.phaseRange}>PHASE {stage.step}</span>
                          <span className={styles.phaseTag}>{stageTag}</span>
                        </div>
                        <h3 className={styles.stageTitle}>{stage.title}</h3>
                        <p className={styles.stageSummary}>{stage.summary}</p>
                      </div>
                      <span className={styles.toggleCircle} aria-hidden="true">
                        {isOpen ? '−' : '+'}
                      </span>
                    </button>

                    <div className={styles.artifactStrip}>
                      {stage.artifacts.map((artifact) => (
                        <Badge key={artifact} tone="accent">
                          {artifact}
                        </Badge>
                      ))}
                    </div>

                    {isOpen && (
                      <div id={`process-details-${stage.id}`} className={styles.detailsGrid}>
                        <div className={styles.detailCol}>
                          <h4 className={styles.detailHeading}>01 // Required Inputs</h4>
                          <ul className={styles.detailList}>
                            {stage.inputs.map((item) => (
                              <li key={item} className={styles.detailItem}>
                                <span className={styles.marker} aria-hidden="true">
                                  /
                                </span>
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className={styles.detailCol}>
                          <h4 className={styles.detailHeading}>02 // Engineering Execution</h4>
                          <ul className={styles.detailList}>
                            {stage.engineeringWork.map((item) => (
                              <li key={item} className={styles.detailItem}>
                                <span className={styles.marker} aria-hidden="true">
                                  /
                                </span>
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    )}
                  </div>
                </li>
              </Reveal>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}
