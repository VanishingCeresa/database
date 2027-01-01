// Shared by challenges.html (the tables) and challenge.html (the page of one curve). The data is in data/challenges.js.
// The cells (signature, link to the catalogue) are also used by the pages of the useful curves, see assets/useful-curves.js.

const CHALLENGE_NONE = '<span class="muted" title="not recorded">–</span>';

// The curves with their labels, U.genus.dimension.letter; null if the data file could not be read.
// They are lettered as in the catalogue: a, b, c, ... among those with the same genus and dimension, in the order of the file.
function loadChallenges() {
  const list = window.CERESA_CHALLENGES;
  if (!list) return null;
  loadExamples().catch(() => {});   // gives the examples of the catalogue their labels
  assignLabels(list);
  list.forEach(c => { c._label = `U.${c._label}`; });
  return list;
}
const challengeLink = c => `<a class="label" href="challenge.html?id=${encodeURIComponent(c.id)}">${escapeHTML(labelOf(c))}</a>`;
const challengeGroup = c => c.group ? `$${escapeHTML(c.group)}$` : CHALLENGE_NONE;
const challengeSignature = c => !c.signature ? CHALLENGE_NONE
  : c.signature.length ? `$[${c.orbitGenus || 0};\\,${c.signature.join(",")}]$` : `$[${c.genus};\\,-]$`;
// Link to an example of the catalogue, or "" if there is none with this id.
function catalogueLink(id) {
  const r = window.CERESA_EXAMPLES?.examples.find(x => x.id === id);
  return r ? labelLink(r) + (r.type === "family" ? '<span class="tag">family</span>' : "") : "";
}
