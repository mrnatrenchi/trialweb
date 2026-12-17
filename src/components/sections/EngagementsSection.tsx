import { ENGAGEMENT_MODELS } from '../../data/engagements';
import { scrollToElementById } from '../../utils/scroll';
import { Container } from '../ui/Container';
import { Reveal } from '../ui/Reveal';
import { SectionHeader } from '../ui/SectionHeader';
import styles from './EngagementsSection.module.css';

export function EngagementsSection() {
  return (
    <section id="engagements" className={styles.section} aria-labelledby="engagements-heading">
      <Container>
        <Reveal>
          <SectionHeader
            headingId="engagements-heading"
            index="05"
            eyebrow="Engagement Models"
            title="Clear scopes, direct engineer access, zero lock-in."
            lead="You work directly with the engineers writing your code. Every engagement ships inside version-controlled repositories that belong to your organization."
          />
        </Reveal>

        <div className={styles.grid}>
          {ENGAGEMENT_MODELS.map((model, idx) => {
            const isInverted = model.id === 'embedded-engineering';
            const delay = (idx * 60) as 0 | 60 | 120;

            return (
              <Reveal key={model.id} delayMs={delay} className={styles.cardReveal}>
                <article
                  className={`${styles.card} ${isInverted ? styles.cardInverted : ''}`.trim()}
                >
                  <div className={styles.cardTop}>
                    <div className={styles.codeBar}>
                      <span className={styles.code}>{model.code}</span>
                      {isInverted && <span className={styles.featuredTag}>Ongoing Roadmap</span>}
                    </div>
                    <h3 className={styles.name}>{model.name}</h3>
                    <p className={styles.bestFor}>{model.bestFor}</p>
                  </div>

                  <dl className={styles.terms}>
                    <div className={styles.termRow}>
                      <dt>Cadence</dt>
                      <dd>{model.cadence}</dd>
                    </div>
                    <div className={styles.termRow}>
                      <dt>Ownership</dt>
                      <dd>{model.ownership}</dd>
                    </div>
                  </dl>

                  <ul className={styles.highlights}>
                    {model.highlights.map((item) => (
                      <li key={item} className={styles.highlightItem}>
                        <span className={styles.dash} aria-hidden="true">
                          &mdash;
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className={styles.cardActionRow}>
                    <button
                      type="button"
                      className={`${styles.discussBtn} ${isInverted ? styles.discussBtnInverted : ''}`.trim()}
                      onClick={() => scrollToElementById('discovery')}
                    >
                      <span>Discuss {model.code}</span>
                      <span className={styles.btnCircle} aria-hidden="true">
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
    </section>
  );
}
