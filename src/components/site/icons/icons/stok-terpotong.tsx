import { createIcon } from "../create-icon"

/** Stok ikut terpotong */
export const StokTerpotongIcon = createIcon("StokTerpotongIcon", () => (
  <>
    <circle cx="17" cy="17" r="4" stroke="none" style={{ fill: "var(--lk-accent, #FFC93C)", fillOpacity: "var(--lk-accent-opacity, 1)" }} />
    <rect x="3" y="3" width="18" height="5" rx="1.5" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: "var(--lk-line, currentColor)", strokeOpacity: "var(--lk-line-opacity, 1)" }} />
    <path d="M5 8v11a2 2 0 0 0 2 2h4" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: "var(--lk-line, currentColor)", strokeOpacity: "var(--lk-line-opacity, 1)" }} />
    <path d="M19 8v2" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: "var(--lk-line, currentColor)", strokeOpacity: "var(--lk-line-opacity, 1)" }} />
    <path d="M10 12h2" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: "var(--lk-line, currentColor)", strokeOpacity: "var(--lk-line-opacity, 1)" }} />
    <circle cx="17" cy="17" r="4" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: "var(--lk-line, currentColor)", strokeOpacity: "var(--lk-line-opacity, 1)" }} />
    <path d="M15.5 17h3" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: "var(--lk-line, currentColor)", strokeOpacity: "var(--lk-line-opacity, 1)" }} />
  </>
))

export default StokTerpotongIcon
