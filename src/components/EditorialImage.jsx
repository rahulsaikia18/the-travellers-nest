import { useState } from 'react';
import { BrandMark } from './BrandMark';

/**
 * Renders a homestay photograph with smooth load transition and a refined
 * editorial architectural frame if the photo file has not yet been placed in public/assets/.
 */
export default function EditorialImage({
  src,
  alt,
  label,
  className = '',
  imgClassName = '',
  loading = 'lazy',
  fetchPriority,
  darkFallback = false,
}) {
  const [status, setStatus] = useState('loading');

  return (
    <div
      className={`relative overflow-hidden ${
        darkFallback ? 'bg-forest-light text-ivory/80' : 'bg-beige/70 text-charcoal-muted'
      } ${className}`}
    >
      {/* Subtle fallback editorial plate shown while loading or when asset is pending */}
      {status !== 'loaded' && (
        <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center select-none">
          <svg
            viewBox="0 0 200 120"
            className="absolute inset-0 w-full h-full opacity-20 pointer-events-none"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M0 90 Q 50 65, 100 85 T 200 70"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.7"
            />
            <path
              d="M0 105 Q 60 80, 120 98 T 200 85"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.5"
            />
          </svg>
          <BrandMark
            className="w-8 h-8 mb-3 opacity-60"
            strokeColor="currentColor"
            accentColor="#A85C42"
          />
          {label && (
            <span className="font-serif italic text-sm tracking-wide opacity-75">
              {label}
            </span>
          )}
        </div>
      )}

      {status !== 'error' && (
        <img
          src={src}
          alt={alt}
          loading={loading}
          fetchPriority={fetchPriority}
          decoding="async"
          onLoad={() => setStatus('loaded')}
          onError={() => setStatus('error')}
          className={`w-full h-full object-cover transition-opacity duration-700 ${
            status === 'loaded' ? 'opacity-100' : 'opacity-0'
          } ${imgClassName}`}
        />
      )}
    </div>
  );
}
