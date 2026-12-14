// TCF's leaf logo, added at Rayyan's request (public/tcf-leaf.png, public/tcf-logo-light.png).
const BASE = import.meta.env.BASE_URL;
export const LEAF_SRC = `${BASE}tcf-leaf.png`;
export const LOGO_LIGHT_SRC = `${BASE}tcf-logo-light.png`;

export function Mark({ size = 34 }: { size?: number }) {
  return <img src={LEAF_SRC} alt="" width={Math.round(size * 1.27)} height={size} className="mark" aria-hidden="true" />;
}

export function Wordmark() {
  return (
    <span className="wordmark">
      <Mark size={34} />
      <span className="wordmark__text">
        <b>The Citizens</b>
        <b>Foundation</b>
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
