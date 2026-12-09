import { useState, useEffect } from 'react';

type Tone = 'golden' | 'emerald' | 'mist' | 'amber' | 'twilight' | 'terracotta';

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  tone?: Tone;
  priority?: boolean;
  sizes?: string;
  label?: string;
}

const TONE_GRADIENTS: Record<Tone, string> = {
  golden:
    'radial-gradient(circle at 72% 28%, rgba(200, 150, 62, 0.55) 0%, rgba(15, 61, 62, 0.92) 56%, rgba(10, 43, 44, 1) 100%)',
  emerald:
    'radial-gradient(circle at 25% 30%, rgba(23, 84, 85, 0.85) 0%, rgba(15, 61, 62, 0.96) 55%, rgba(10, 43, 44, 1) 100%)',
  mist:
    'linear-gradient(155deg, rgba(232, 225, 210, 0.35) 0%, rgba(23, 84, 85, 0.88) 46%, rgba(15, 61, 62, 0.98) 100%)',
  amber:
    'radial-gradient(circle at 65% 24%, rgba(223, 179, 101, 0.45) 0%, rgba(181, 83, 47, 0.48) 44%, rgba(15, 61, 62, 0.96) 100%)',
  terracotta:
    'radial-gradient(circle at 30% 70%, rgba(181, 83, 47, 0.55) 0%, rgba(15, 61, 62, 0.94) 65%, rgba(10, 43, 44, 1) 100%)',
  twilight:
    'radial-gradient(circle at 50% 25%, rgba(200, 150, 62, 0.38) 0%, rgba(10, 43, 44, 0.98) 62%, rgba(27, 31, 30, 1) 100%)',
};

/**
 * Renders a responsive image with a luxury Ceylon-toned gradient & subtle hill-silhouette
 * placeholder while loading or whenever the Gemini-generated asset is not yet placed in /public/images/.
 */
export function ImageWithFallback({
  src,
  alt,
  className = '',
  imgClassName = '',
  tone = 'emerald',
  priority = false,
  sizes = '(max-width: 768px) 100vw, 50vw',
  label,
}: ImageWithFallbackProps) {
  const [loaded, setLoaded] = useState(false);
  const [errored, setErrored] = useState(false);

  useEffect(() => {
    setLoaded(false);
    setErrored(false);
  }, [src]);

  return (
    <div
      className={`relative overflow-hidden bg-ceylon-deep ${className}`}
      style={{ backgroundImage: TONE_GRADIENTS[tone] }}
    >
      {/* Decorative subtle hill-country silhouette so missing assets still look editorial */}
      <svg
        aria-hidden="true"
        viewBox="0 0 800 500"
        preserveAspectRatio="xMidYMax slice"
        className={`pointer-events-none absolute inset-0 h-full w-full transition-opacity duration-700 ${
          loaded && !errored ? 'opacity-0' : 'opacity-30'
        }`}
      >
        <path
          d="M0 360 C160 280, 290 310, 430 250 C570 190, 690 245, 800 210 L800 500 L0 500 Z"
          fill="#0A2B2C"
        />
        <path
          d="M0 415 C200 355, 360 390, 540 325 C670 280, 740 315, 800 300 L800 500 L0 500 Z"
          fill="#C8963E"
          fillOpacity="0.22"
        />
        <circle cx="620" cy="120" r="56" fill="#DFB365" fillOpacity="0.18" />
      </svg>

      {/* Subtle watermark label only if image file is not yet added */}
      {errored && label && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center p-6 text-center">
          <div className="rounded-full border border-sand/20 bg-ceylon-deep/45 px-4 py-1.5 backdrop-blur-sm">
            <span className="font-serif text-sm tracking-wide text-sand/85">{label}</span>
          </div>
        </div>
      )}

      {!errored && (
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          fetchPriority={priority ? 'high' : 'auto'}
          sizes={sizes}
          onLoad={() => setLoaded(true)}
          onError={() => setErrored(true)}
          className={`h-full w-full object-cover transition-opacity duration-700 ease-luxury ${
            loaded ? 'opacity-100' : 'opacity-0'
          } ${imgClassName}`}
        />
      )}
    </div>
  );
}
