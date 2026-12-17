import styles from './PlaceholderNotice.module.css';

interface PlaceholderNoticeProps {
  label: string;
  tone?: 'light' | 'dark';
}

export function PlaceholderNotice({ label, tone = 'light' }: PlaceholderNoticeProps) {
  return (
    <span className={`${styles.notice} ${tone === 'dark' ? styles.dark : ''}`.trim()}>
      {label}
    </span>
  );
}
