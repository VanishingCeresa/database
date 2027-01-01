// Light or dark mode. Loaded in <head> WITHOUT defer and before the stylesheet, so that the page is never drawn
// in the wrong colours. The page follows the setting of the computer until the visitor uses the button of the
// toolbar (drawn in assets/site.js); the choice is then remembered in this browser. Choosing again the mode of
// the computer forgets it, and the page follows the computer again.
// The colours of the two modes are at the top of assets/style.css.
const THEME = (() => {
  const KEY = "ceresa-theme", system = window.matchMedia("(prefers-color-scheme: dark)");
  const ofSystem = () => (system.matches ? "dark" : "light");
  const saved = () => { try { const t = localStorage.getItem(KEY); return t === "dark" || t === "light" ? t : null; } catch (e) { return null; } };
  let chosen = saved();
  const current = () => chosen || ofSystem();
  function apply() {
    document.documentElement.dataset.theme = current();
    document.querySelectorAll(".theme-btn").forEach(label);
  }
  function label(btn) {
    const other = current() === "dark" ? "light" : "dark";
    btn.setAttribute("aria-label", `Switch to ${other} mode`);
    btn.title = `Switch to ${other} mode`;
  }
  function toggle() {
    const next = current() === "dark" ? "light" : "dark";
    chosen = next === ofSystem() ? null : next;
    try { chosen ? localStorage.setItem(KEY, chosen) : localStorage.removeItem(KEY); } catch (e) {}
    apply();
  }
  system.addEventListener("change", apply);
  window.addEventListener("storage", e => { if (e.key === KEY || e.key === null) { chosen = saved(); apply(); } });   // changed in another tab
  apply();
  return { toggle, label };
})();
