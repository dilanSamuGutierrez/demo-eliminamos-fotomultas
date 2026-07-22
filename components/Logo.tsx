export default function Logo({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      role="img"
      aria-label="Eliminamos Fotomultas"
      fill="none"
    >
      <circle cx="32" cy="32" r="30" stroke="currentColor" strokeWidth="1.4" opacity="0.35" />
      {/* búho estilizado */}
      <path
        d="M32 13c-8.5 0-15 6.2-15 14.6 0 5 1.6 8.4 1.6 12.4 0 5-2.1 7.4-2.1 9.6 0 1.4 1 2.4 2.6 2.4 3.4 0 5.2-3 6.4-6.2 2 1.2 4.2 1.8 6.5 1.8s4.5-.6 6.5-1.8c1.2 3.2 3 6.2 6.4 6.2 1.6 0 2.6-1 2.6-2.4 0-2.2-2.1-4.6-2.1-9.6 0-4 1.6-7.4 1.6-12.4C47 19.2 40.5 13 32 13Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <circle cx="25" cy="28" r="4.6" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="39" cy="28" r="4.6" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="25" cy="28" r="1.7" fill="currentColor" />
      <circle cx="39" cy="28" r="1.7" fill="currentColor" />
      <path d="M32 31.5l-2.6 3.6h5.2L32 31.5Z" fill="currentColor" />
    </svg>
  );
}
