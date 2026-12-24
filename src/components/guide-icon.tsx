/**
 * InteractUp Guide mark: a conversation bubble carrying a compass needle, so the
 * icon reads as guidance and direction rather than a generic AI sparkle. Pure
 * currentColor strokes, no fill plates, so it inherits the theme and the button.
 */
export function GuideIcon({ size = 15, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={`guide-icon ${className}`}
    >
      <path
        d="M5.8 4.4h12.4a3.2 3.2 0 0 1 3.2 3.2v4.8a3.2 3.2 0 0 1-3.2 3.2h-6.6l-3.6 3.1v-3.1H5.8a3.2 3.2 0 0 1-3.2-3.2V7.6a3.2 3.2 0 0 1 3.2-3.2Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <g className="guide-icon-needle">
        <path
          d="M12 6.9 13.9 10 12 13.1 10.1 10 12 6.9Z"
          stroke="currentColor"
          strokeWidth="1.35"
          strokeLinejoin="round"
        />
        <path d="M12 6.9 13.9 10h-3.8L12 6.9Z" fill="currentColor" stroke="none" />
      </g>
    </svg>
  );
}
