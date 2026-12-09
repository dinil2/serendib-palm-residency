interface LotusDividerProps {
  className?: string;
  light?: boolean;
}

/**
 * Subtle Sri Lankan lotus & Sigiriya-line SVG motif used sparingly as a section divider.
 */
export function LotusDivider({ className = '', light = false }: LotusDividerProps) {
  const strokeColor = light ? 'rgba(246, 239, 227, 0.45)' : 'rgba(200, 150, 62, 0.7)';

  return (
    <div className={`flex items-center justify-center gap-4 ${className}`} aria-hidden="true">
      <span className="h-px w-16 sm:w-24 bg-gradient-to-r from-transparent to-gold/55" />
      <svg
        width="34"
        height="18"
        viewBox="0 0 34 18"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M17 2C15 6.2 14.5 10 17 14C19.5 10 19 6.2 17 2Z"
          stroke={strokeColor}
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <path
          d="M17 14C13.5 11.8 10.5 8.5 8.5 5.2C11.8 6.4 14.5 9.2 17 14Z"
          stroke={strokeColor}
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <path
          d="M17 14C20.5 11.8 23.5 8.5 25.5 5.2C22.2 6.4 19.5 9.2 17 14Z"
          stroke={strokeColor}
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <path
          d="M4 15.5H30"
          stroke={strokeColor}
          strokeWidth="1"
          strokeLinecap="round"
          strokeDasharray="2 3"
        />
      </svg>
      <span className="h-px w-16 sm:w-24 bg-gradient-to-l from-transparent to-gold/55" />
    </div>
  );
}
