import { useState } from 'react';
import { STACK_LAYERS, type StackLayerId } from '../../data/stack';
import { Badge } from '../ui/Badge';
import { Container } from '../ui/Container';
import { Reveal } from '../ui/Reveal';
import { SectionHeader } from '../ui/SectionHeader';
import styles from './StackSection.module.css';

const FILTERS: { id: StackLayerId; label: string }[] = [
  { id: 'all', label: 'All Layers (04)' },
  { id: 'client', label: 'L1 Client' },
  { id: 'backend', label: 'L2 Services' },
  { id: 'data', label: 'L3 Data' },
  { id: 'delivery', label: 'L4 Delivery' },
];

const MARQUEE_ROW_ONE = [
  { label: 'React & TypeScript', highlighted: true },
  { label: 'Next.js App Router', highlighted: false },
  { label: 'Vite', highlighted: false },
  { label: 'React Native', highlighted: true },
  { label: 'Node.js / TypeScript', highlighted: false },
  { label: 'Go Services', highlighted: true },
  { label: 'Python (FastAPI)', highlighted: false },
  { label: 'OpenAPI 3.1', highlighted: false },
  { label: 'GraphQL & WebSockets', highlighted: true },
  { label: 'Playwright & Vitest', highlighted: false },
];

const MARQUEE_ROW_TWO = [
  { label: 'PostgreSQL', highlighted: true },
  { label: 'Redis', highlighted: false },
  { label: 'SQLite / Local-First', highlighted: false },
  { label: 'Message Queues', highlighted: true },
  { label: 'Docker & Containers', highlighted: false },
  { label: 'Terraform / IaC', highlighted: true },
  { label: 'GitHub Actions CI/CD', highlighted: false },
  { label: 'AWS / GCP / Cloudflare', highlighted: false },
  { label: 'OpenTelemetry', highlighted: true },
  { label: 'Strict Design Tokens', highlighted: false },
];

export function StackSection() {
  const [selectedLayer, setSelectedLayer] = useState<StackLayerId>('all');

  const visibleLayers =
    selectedLayer === 'all'
      ? STACK_LAYERS
      : STACK_LAYERS.filter((layer) => layer.id === selectedLayer);

  return (
    <section id="architecture" className={styles.section} aria-labelledby="stack-heading">
      <Container>
        <Reveal>
          <SectionHeader
            headingId="stack-heading"
            index="03"
            eyebrow="Capabilities & Stack Architecture"
            title="Opinionated defaults chosen for long-term clarity."
            lead="We avoid novelty stacks that age poorly. Every layer is selected for strong typing, straightforward debugging, and broad hiring availability when your internal team takes over."
          />
        </Reveal>

        {/* Reference-Style Dual-State Continuous Technology Marquee */}
        <Reveal delayMs={60}>
          <div
            className={styles.marqueeShell}
            aria-label="Core engineering technologies"
            role="region"
          >
            <div className={styles.marqueeTrackLeft}>
              {[...MARQUEE_ROW_ONE, ...MARQUEE_ROW_ONE].map((item, idx) => (
                <span
                  key={`r1-${idx}-${item.label}`}
                  className={`${styles.marqueePill} ${item.highlighted ? styles.marqueePillDark : ''}`.trim()}
                  aria-hidden={idx >= MARQUEE_ROW_ONE.length}
                >
                  {item.highlighted && <span className={styles.pillDot} aria-hidden="true" />}
                  <span>{item.label}</span>
                </span>
              ))}
            </div>

            <div className={styles.marqueeTrackRight}>
              {[...MARQUEE_ROW_TWO, ...MARQUEE_ROW_TWO].map((item, idx) => (
                <span
                  key={`r2-${idx}-${item.label}`}
                  className={`${styles.marqueePill} ${item.highlighted ? styles.marqueePillDark : ''}`.trim()}
                  aria-hidden={idx >= MARQUEE_ROW_TWO.length}
                >
                  {item.highlighted && <span className={styles.pillDot} aria-hidden="true" />}
                  <span>{item.label}</span>
                </span>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delayMs={120}>
          <div className={styles.filterWrap}>
            <div className={styles.filterBar} role="group" aria-label="Filter architecture layers">
              {FILTERS.map((filter) => {
                const active = selectedLayer === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    aria-pressed={active}
                    className={`${styles.filterBtn} ${active ? styles.filterBtnActive : ''}`.trim()}
                    onClick={() => setSelectedLayer(filter.id)}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div key={selectedLayer} className={styles.matrix}>
            {visibleLayers.map((layer) => (
              <article key={layer.id} className={styles.layerRow}>
                <div className={styles.layerIdentity}>
                  <span className={styles.layerIndex}>{layer.index}</span>
                  <div>
                    <h3 className={styles.layerLabel}>{layer.label}</h3>
                    <p className={styles.layerPrinciple}>{layer.principle}</p>
                  </div>
                </div>

                <div className={styles.layerTech}>
                  <p className={styles.colLabel}>Primary Technologies</p>
                  <div className={styles.badgeWrap}>
                    {layer.technologies.map((tech) => (
                      <Badge key={tech} tone="accent">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className={styles.layerStandards}>
                  <p className={styles.colLabel}>Engineering Standards</p>
                  <ul className={styles.standardsList}>
                    {layer.standards.map((std) => (
                      <li key={std} className={styles.standardItem}>
                        <span className={styles.dot} aria-hidden="true" />
                        <span>{std}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
