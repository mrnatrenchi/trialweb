import lockupUrl from '../../assets/4path-lockup.svg';
import styles from './BrandLogo.module.css';

interface BrandLogoProps {
  height?: number;
  className?: string;
}

export function BrandLogo({ height = 32, className = '' }: BrandLogoProps) {
  const width = Math.round((height * 684) / 191);

  return (
    <img
      src={lockupUrl}
      alt="4PATH"
      width={width}
      height={height}
      className={`${styles.logo} ${className}`.trim()}
      decoding="async"
    />
  );
}
