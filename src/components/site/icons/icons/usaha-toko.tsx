import { createIcon } from "../create-icon"

/** Toko & kelontong */
export const UsahaTokoIcon = createIcon("UsahaTokoIcon", () => (
  <>
    <rect x="9.5" y="15.5" width="5" height="5.5" stroke="none" style={{ fill: "var(--lk-accent, #FFC93C)", fillOpacity: "var(--lk-accent-opacity, 1)" }} />
    <path d="M3 9l1.500-5h15L21 9a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0z" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: "var(--lk-line, currentColor)", strokeOpacity: "var(--lk-line-opacity, 1)" }} />
    <path d="M5 12.500V19a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6.500" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: "var(--lk-line, currentColor)", strokeOpacity: "var(--lk-line-opacity, 1)" }} />
    <path d="M9.500 21v-5.500h5V21" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: "var(--lk-line, currentColor)", strokeOpacity: "var(--lk-line-opacity, 1)" }} />
  </>
))

export default UsahaTokoIcon
