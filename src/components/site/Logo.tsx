/** DevStudioIT mark: business document. */
export function LogoMark({ className = "size-9" }: { className?: string }) {
  return (
    <span className={`relative inline-grid place-items-center rounded-xl bg-brand-gradient text-white shadow-lg shadow-brand-600/30 ${className}`}>
      <svg viewBox="0 0 24 24" fill="none" className="size-[62%]" aria-hidden="true">
        <path
          d="M7 3.75h7.5L19 8.25V20.25a.75.75 0 0 1-.75.75H7.75A.75.75 0 0 1 7 20.25V3.75Z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path d="M14.5 3.75V8.5H19" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
        <path d="M9.5 12h5M9.5 15.5h5M9.5 8.75h2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    </span>
  );
}
