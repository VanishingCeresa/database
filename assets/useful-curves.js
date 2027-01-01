// Shared by useful-curves.html (the table) and useful-curve.html (the page of one curve). The data is in data/useful-curves.js.
// Uses challengeSignature and catalogueLink of assets/challenges.js.

// The curves with their labels, T.genus.dimension.letter; null if the data file could not be read.
function loadUsefulCurves() {
  const list = window.CERESA_USEFUL_CURVES;
  if (!list) return null;
  loadExamples().catch(() => {});   // gives the examples of the catalogue their labels
  assignLabels(list);
  list.forEach(c => { c._label = `T.${c._label}`; });
  return list;
}
const usefulLink = c => `<a class="label" href="useful-curve.html?id=${encodeURIComponent(c.id)}">${escapeHTML(labelOf(c))}</a>`;
const usefulGroup = c => c.group ? `$${escapeHTML(c.group)}$` : c.order ? `order $${c.order}$` : CHALLENGE_NONE;
