import { createIcon } from "../create-icon"

/** Nasi goreng */
export const NasiGorengIcon = createIcon("NasiGorengIcon", () => (
  <>
    <circle cx="12.5" cy="12" r="2.2" stroke="none" style={{ fill: "var(--lk-accent, #FFC93C)", fillOpacity: "var(--lk-accent-opacity, 1)" }} />
    <circle cx="12" cy="12" r="9" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: "var(--lk-line, currentColor)", strokeOpacity: "var(--lk-line-opacity, 1)" }} />
    <path d="M12 7c2 0 2.6 1.2 4 2s1.8 2.6.8 4.2-2.300 1.300-3.300 2.800-3.200 1.200-4-.2-2.700-1.600-2.700-3.600 1.700-2.200 2.500-3.200S10.700 7 12 7z" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: "var(--lk-line, currentColor)", strokeOpacity: "var(--lk-line-opacity, 1)" }} />
  </>
))

export default NasiGorengIcon
