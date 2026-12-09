import type { ButtonHTMLAttributes, AnchorHTMLAttributes, ReactNode } from 'react';

type Variant = 'gold' | 'ceylon' | 'ghost' | 'ghostDark' | 'subtle';
type Size = 'sm' | 'md' | 'lg';

interface BaseProps {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
  className?: string;
}

type ButtonProps = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type AnchorProps = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

const VARIANT_STYLES: Record<Variant, string> = {
  gold: 'bg-gold text-ceylon-deep hover:bg-gold-light shadow-gold font-semibold',
  ceylon: 'bg-ceylon text-sand hover:bg-ceylon-light shadow-soft font-medium',
  ghost:
    'border border-sand/45 text-sand hover:bg-sand/12 hover:border-gold-light backdrop-blur-sm font-medium',
  ghostDark:
    'border border-ceylon/25 text-ceylon hover:bg-ceylon hover:text-sand font-medium',
  subtle: 'bg-mist text-ceylon hover:bg-mist-dark font-medium',
};

const SIZE_STYLES: Record<Size, string> = {
  sm: 'px-4 py-2 text-xs tracking-wide',
  md: 'px-6 py-3 text-sm tracking-wide',
  lg: 'px-7 py-3.5 text-sm md:text-base tracking-wide',
};

export function Button(props: ButtonProps | AnchorProps) {
  const { variant = 'gold', size = 'md', children, className = '', ...rest } = props;
  const classes = [
    'inline-flex items-center justify-center gap-2 rounded-full transition-all duration-300 ease-luxury',
    'active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none',
    VARIANT_STYLES[variant],
    SIZE_STYLES[size],
    className,
  ].join(' ');

  if ('href' in props && props.href) {
    const anchorProps = rest as AnchorHTMLAttributes<HTMLAnchorElement>;
    return (
      <a className={classes} data-cursor="pointer" {...anchorProps}>
        {children}
      </a>
    );
  }

  const buttonProps = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button type={buttonProps.type ?? 'button'} className={classes} data-cursor="pointer" {...buttonProps}>
      {children}
    </button>
  );
}
