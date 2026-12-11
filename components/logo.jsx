// TameerRadar logo: an original radar mark (rings + sweep line) with the app name.
export function Logo({ className = "" }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 font-sans text-lg font-bold sm:gap-2 sm:text-xl ${className}`}
    >
      <svg
        viewBox="0 0 32 32"
        className="size-7 shrink-0 sm:size-8"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        aria-hidden="true"
      >
        <circle cx="16" cy="16" r="13" className="text-primary" />
        <circle cx="16" cy="16" r="7" className="text-primary" />
        <path d="M16 16 L26 8" strokeLinecap="round" className="text-primary" />
        <circle cx="16" cy="16" r="2" fill="currentColor" stroke="none" className="text-primary" />
      </svg>
      <span>
        Tameer<span className="text-primary">Radar</span>
      </span>
    </span>
  );
}
