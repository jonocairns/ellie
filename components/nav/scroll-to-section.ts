/*
 * Scrolling to a section from the About this site nav: the browser's own
 * smooth scroll, eased at both ends, the same as the back-to-top button
 * (Ellie, 11 Dec 2026). On phones it starts at once, behind the closing
 * menu. With reduced motion switched on it jumps straight there.
 */
export function scrollToSection(id: string) {
  const target = document.getElementById(id);
  if (!target) return;
  history.replaceState(history.state, "", `#${id}`);
  const reduced =
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
  target.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
}
