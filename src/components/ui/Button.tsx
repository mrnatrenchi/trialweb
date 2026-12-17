import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import styles from './Button.module.css';

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'inverse';
type ButtonSize = 'sm' | 'md' | 'lg';

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  withArrow?: boolean;
  arrowSymbol?: string;
  children: ReactNode;
  className?: string;
}

type ButtonAsButton = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type ButtonAsLink = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

export function Button(props: ButtonProps) {
  const {
    variant = 'primary',
    size = 'md',
    withArrow = false,
    arrowSymbol = '↗',
    children,
    className = '',
  } = props;

  const classes = [
    styles.button,
    styles[variant],
    styles[size],
    withArrow ? styles.withArrow : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const content = (
    <>
      <span className={styles.label}>{children}</span>
      {withArrow && (
        <span className={styles.arrowCircle} aria-hidden="true">
          {arrowSymbol}
        </span>
      )}
    </>
  );

  if ('href' in props && props.href !== undefined) {
    const {
      variant: _v,
      size: _s,
      withArrow: _wa,
      arrowSymbol: _as,
      className: _c,
      children: _ch,
      ...anchorProps
    } = props;
    return (
      <a className={classes} {...anchorProps}>
        {content}
      </a>
    );
  }

  const {
    variant: _v,
    size: _s,
    withArrow: _wa,
    arrowSymbol: _as,
    className: _c,
    children: _ch,
    type = 'button',
    ...buttonProps
  } = props;
  return (
    <button type={type} className={classes} {...buttonProps}>
      {content}
    </button>
  );
}
