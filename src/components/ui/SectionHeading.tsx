interface SectionHeadingProps {
  eyebrow: string;
  heading: string;
  subheading?: string;
  align?: 'left' | 'center';
  light?: boolean;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  heading,
  subheading,
  align = 'left',
  light = false,
  className = '',
}: SectionHeadingProps) {
  const alignment = align === 'center' ? 'text-center mx-auto max-w-3xl' : 'text-left max-w-2xl';

  return (
    <div className={`${alignment} ${className}`}>
      <p
        className={`text-xs font-semibold uppercase tracking-[0.22em] ${
          light ? 'text-gold-light' : 'text-gold-dark'
        }`}
      >
        {eyebrow}
      </p>
      <h2
        className={`mt-3 font-serif text-display-section font-medium ${
          light ? 'text-sand' : 'text-ceylon'
        }`}
      >
        {heading}
      </h2>
      {subheading && (
        <p
          className={`mt-4 text-sm sm:text-base leading-relaxed ${
            light ? 'text-sand/80' : 'text-charcoal-muted'
          }`}
        >
          {subheading}
        </p>
      )}
    </div>
  );
}
