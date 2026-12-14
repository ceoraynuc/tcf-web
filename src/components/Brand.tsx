// Original text wordmark for this concept site (TCF's official logo file is not bundled).
// To use the official logo with TCF's permission, put it at public/tcf-logo.svg and
// set LOGO_SRC below to `${import.meta.env.BASE_URL}tcf-logo.svg`.
export const LOGO_SRC: string | null = null;

export function Mark({ size = 34 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true" className="mark">
      <rect width="40" height="40" rx="12" fill="var(--green)" />
      <path d="M9 27 L20 12 L31 27" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="20" cy="12" r="3.6" fill="var(--sun)" />
      <path d="M12 31 H28" stroke="rgba(255,255,255,.6)" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

export function Wordmark() {
  if (LOGO_SRC) return <img src={LOGO_SRC} alt="The Citizens Foundation" className="logo-img" height={36} />;
  return (
    <span className="wordmark">
      <Mark />
      <span className="wordmark__text">
        <b>TCF</b>
        <small>The Citizens Foundation</small>
      </span>
    </span>
  );
}

export function Arrow() {
  return <span className="arrow" aria-hidden="true">→</span>;
}

export function ExtIcon() {
  return <span className="ext" aria-hidden="true">↗</span>;
}
