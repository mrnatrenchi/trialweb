import styles from './SectionHeader.module.css';

interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  lead: string;
  headingId?: string;
  tone?: 'light' | 'dark';
  align?: 'center' | 'left';
}

export function SectionHeader({
  index,
  eyebrow,
  title,
  lead,
  headingId,
  tone = 'light',
  align = 'center',
}: SectionHeaderProps) {
  const isDark = tone === 'dark';
  const isCentered = align === 'center';

  return (
    <header
      className={`${styles.header} ${isDark ? styles.dark : ''} ${isCentered ? styles.centered : ''}`.trim()}
    >
      <div className={styles.meta}>
        <span className={styles.index}>{index}</span>
        <span className={styles.slash} aria-hidden="true" />
        <span className={styles.eyebrow}>{eyebrow}</span>
      </div>
      <div className={styles.copyWrap}>
        <h2 id={headingId} className={styles.title}>
          {title}
        </h2>
        <p className={styles.lead}>{lead}</p>
      </div>
    </header>
  );
}
