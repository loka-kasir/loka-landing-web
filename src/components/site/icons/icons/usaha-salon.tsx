import { createIcon } from "../create-icon"

/** Salon & barbershop */
export const UsahaSalonIcon = createIcon("UsahaSalonIcon", () => (
  <>
    <circle cx="6.5" cy="17.5" r="3" stroke="none" style={{ fill: "var(--lk-accent, #FFC93C)", fillOpacity: "var(--lk-accent-opacity, 1)" }} />
    <circle cx="17.5" cy="17.5" r="3" stroke="none" style={{ fill: "var(--lk-accent, #FFC93C)", fillOpacity: "var(--lk-accent-opacity, 1)" }} />
    <circle cx="6.5" cy="17.5" r="3" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: "var(--lk-line, currentColor)", strokeOpacity: "var(--lk-line-opacity, 1)" }} />
    <circle cx="17.5" cy="17.5" r="3" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: "var(--lk-line, currentColor)", strokeOpacity: "var(--lk-line-opacity, 1)" }} />
    <path d="M8.200 15L16.500 3" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: "var(--lk-line, currentColor)", strokeOpacity: "var(--lk-line-opacity, 1)" }} />
    <path d="M15.800 15L7.500 3" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: "var(--lk-line, currentColor)", strokeOpacity: "var(--lk-line-opacity, 1)" }} />
  </>
))

export default UsahaSalonIcon
