import { createIcon } from "../create-icon"

/** Cocokkan kas per shift */
export const CocokkanKasIcon = createIcon("CocokkanKasIcon", () => (
  <>
    <circle cx="12" cy="8.5" r="2.2" stroke="none" style={{ fill: "var(--lk-accent, #FFC93C)", fillOpacity: "var(--lk-accent-opacity, 1)" }} />
    <path d="M6 13V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v8" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: "var(--lk-line, currentColor)", strokeOpacity: "var(--lk-line-opacity, 1)" }} />
    <rect x="3" y="13" width="18" height="8" rx="2" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: "var(--lk-line, currentColor)", strokeOpacity: "var(--lk-line-opacity, 1)" }} />
    <path d="M10 17h4" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: "var(--lk-line, currentColor)", strokeOpacity: "var(--lk-line-opacity, 1)" }} />
  </>
))

export default CocokkanKasIcon
