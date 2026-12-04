import React from 'react';

/**
 * Custom SVG icon representing InterviewAce:
 * A conversational interview speech bubble containing an AI voice waveform.
 */
export function BrandLogoMark({ className = 'w-5 h-5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Interview speech bubble */}
      <path
        d="M6 4H18A3 3 0 0 1 21 7V13A3 3 0 0 1 18 16H10.5L6.6 19.3Q5.5 20.2 5.5 18.8V15.96A3 3 0 0 1 3 13V7A3 3 0 0 1 6 4Z"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* AI voice & audio waveform */}
      <path
        d="M8.25 8.75V11.25M10.75 6.75V13.25M13.25 7.75V12.25M15.75 8.75V11.25"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
    </svg>
  );
}

const SIZE_CLASSES = {
  sm: {
    box: 'w-8 h-8 rounded-lg',
    icon: 'w-4 h-4',
    title: 'text-base',
    subtitle: 'text-[10px]',
  },
  md: {
    box: 'w-9 h-9 rounded-xl',
    icon: 'w-5 h-5',
    title: 'text-base',
    subtitle: 'text-[10px]',
  },
  lg: {
    box: 'w-10 h-10 rounded-xl',
    icon: 'w-5 h-5',
    title: 'text-lg',
    subtitle: 'text-[11px]',
  },
};

/**
 * Reusable InterviewAce Brand Logo Badge + optional Wordmark
 */
export default function BrandLogo({
  size = 'md',
  variant = 'emerald',
  showText = false,
  subtitle,
  badgeText,
  className = '',
  iconBoxClassName = '',
}) {
  const styles = SIZE_CLASSES[size] || SIZE_CLASSES.md;
  const variantClass =
    variant === 'light'
      ? 'bg-white text-emerald-700 shadow-md'
      : 'bg-gradient-to-br from-emerald-500 to-emerald-700 text-white shadow-sm shadow-emerald-600/25';

  return (
    <div className={`inline-flex items-center gap-2.5 ${className}`}>
      <div
        className={`${styles.box} ${variantClass} flex items-center justify-center shrink-0 ${iconBoxClassName}`}
      >
        <BrandLogoMark className={styles.icon} />
      </div>

      {showText && (
        <div>
          <div className="flex items-center gap-2">
            <span
              className={`font-extrabold tracking-tight ${styles.title} ${
                variant === 'light' ? 'text-white' : 'text-slate-900'
              }`}
            >
              Interview
              <span className={variant === 'light' ? 'text-emerald-200' : 'text-emerald-600'}>
                Ace
              </span>
            </span>
            {badgeText && (
              <span className="text-[10px] font-semibold uppercase tracking-wider px-1.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                {badgeText}
              </span>
            )}
          </div>
          {subtitle && (
            <span
              className={`block font-medium ${styles.subtitle} ${
                variant === 'light' ? 'text-emerald-100' : 'text-slate-500'
              }`}
            >
              {subtitle}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
