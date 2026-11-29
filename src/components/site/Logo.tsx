/** DevStudioIT mark: invoice / contract document with seal. */
export function LogoMark({ className = "size-9" }: { className?: string }) {
  return (
    <span className={`relative inline-grid place-items-center rounded-xl bg-brand-gradient text-white shadow-lg shadow-brand-600/30 ${className}`}>
      <svg viewBox="0 0 24 24" fill="none" className="size-[62%]" aria-hidden="true">
        <path
          d="M6.5 3.75h8.25L19 7.9V19.5a.75.75 0 0 1-.75.75H6.5A.75.75 0 0 1 5.75 19.5V4.5A.75.75 0 0 1 6.5 3.75Z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path d="M14.75 3.75V8H19" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
        <path d="M8.5 11h7M8.5 14h7M8.5 17h4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <circle cx="17.25" cy="16.75" r="3.1" fill="currentColor" />
        <path d="M15.95 16.75l0.85 0.85 1.75-1.85" stroke="#7c3aed" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}
