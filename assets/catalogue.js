// Builds the records (home page) and the catalogue list from data/examples.js.
//
//   <div id="records"></div>     number of examples and highest genus
//   <div id="catalogue"></div>   search, filters and the list
//
// A page shows a subset when its <body> has data-status="chow|griffiths|conditional"
// and/or data-genus="3". To make a page for genus 4: copy genus3.html, change the 3s.

const STATUS_PAGE = { chow: "chow.html", griffiths: "griffiths.html", conditional: "conditional.html" };
const GENUS_PAGE = { 3: "genus3.html" };   // add  4: "genus4.html"  once that page exists

const stripKnowls = s => String(s ?? "").replace(/\{\{[\w-]+\|?([^}]*)\}\}/g, "$1");
const plainText = s => stripKnowls(s).replace(/<[^>]*>/g, "").replace(/[$\\{}]/g, "").toLowerCase();
const genusOf = r => Number(r.genus);
const DASH = '<span class="muted" title="not recorded">–</span>';

function renderRecords(el, all) {
  const top = Math.max(...all.map(genusOf).filter(g => !isNaN(g)));
  const holder = all.find(r => genusOf(r) === top);
  el.innerHTML = `<div class="recs">
    <a class="rec count" href="#catalogue"><span class="n">${all.length}</span><span class="l">Examples recorded</span></a>
    <a class="rec genus" href="example.html?id=${encodeURIComponent(holder.id)}"><span class="n">${top}</span><span class="l">Highest genus recorded</span></a>
  </div>`;
}

// Signature written as in the LMFDB: [quotient genus; orders of the branch points].
function signatureHTML(r) {
  if (!r.gap || r.signature === null) return DASH;
  const sig = r.signature || [];
  return sig.length ? `$[0;\\,${sig.join(",")}]$` : `$[${escapeHTML(r.genus)};\\,-]$`;
}
// The table's columns. "Label" is always shown; the others can be hidden with the Columns menu,
// and the choice is remembered in this browser.
const COLUMNS = [
  { id: "label",     head: "Label",                key: "label",     fixed: true },
  { id: "genus",     head: "Genus",                key: "genus",     cls: "num" },
  { id: "dimension", head: "Dim.",                 key: "dimension", cls: "num", title: "Dimension of the locus in the moduli space M_g (0 for a single curve)" },
  { id: "group",     head: "$\\mathrm{Aut}(C)$", key: "group" },
  { id: "order",     head: "Order",                key: "order",     cls: "num" },
  { id: "signature", head: "Signature" },
  { id: "status",    head: "Torsion in",           key: "status" },
  { id: "nonhyp",    head: "Non-hyp.",             cls: "ctr",       title: "Proved non-hyperelliptic" },
  { id: "criterion", head: "Decided by",           key: "criterion", title: "Every criterion that decides the example. QZ = Qiu–Zhang, Q = Qiu, LS = Laga–Shnidman, LiSh = Lilienfeldt–Shnidman, Lat = Laterveer; * = only a weaker conclusion" },
];
const COLS_KEY = "ceresa-hidden-columns";

// ---------------------------------------------------------------------------
// Search form. Every field is a constraint; an example is shown only if it
// satisfies all the filled-in fields.
// ---------------------------------------------------------------------------
// Numbers: "3", "3,5", "3-5", "3-", "-5" (and combinations "1,3-5").
function parseNumbers(text) {
  const parts = text.split(",").map(t => t.trim()).filter(Boolean);
  const tests = parts.map(t => {
    let m;
    if ((m = t.match(/^\d+$/))) { const n = +t; return x => x === n; }
    if ((m = t.match(/^(\d*)\s*(?:-|\.\.)\s*(\d*)$/)) && (m[1] || m[2])) {
      const lo = m[1] ? +m[1] : -Infinity, hi = m[2] ? +m[2] : Infinity;
      return x => x >= lo && x <= hi;
    }
    return null;
  });
  if (!parts.length || tests.includes(null)) return null;
  return x => x != null && !isNaN(x) && tests.some(t => t(x));
}
// Group names written as in TeX or plainly compare equal: "C_9" = "C9", "\\mathrm{PSL}_2(\\mathbb{F}_8)" = "PSL2(F8)".
const normGroup = s => String(s ?? "").replace(/\\(mathrm|mathbb|operatorname|rm)/g, "").replace(/[\s{}_^\\$]/g, "").toLowerCase();
// GAP id: "[48,33]", "48,33", "48.33", "48-33".
const parseGap = t => { const m = t.match(/^\[?\s*(\d+)\s*[,.\-]\s*(\d+)\s*\]?$/); return m ? [+m[1], +m[2]] : null; };

const SEARCH_FIELDS = [
  { id: "label",     name: "Label",              hint: "3.48-33.01, or the start of one: 3.48-33" },
  { id: "genus",     name: "Genus",              hint: "3, 3,5 or 4-7" },
  { id: "dimension", name: "Dimension of the locus", hint: "0, or 1-3" },
  { id: "group",     name: "Automorphism group", hint: "[48,33], or a name: C9, PSL2(F8)" },
  { id: "order",     name: "Order of the group", hint: "504, or 100-" },
  { id: "signature", name: "Signature",          hint: "2,3,7 (orders of the branch points)" },
  { id: "status",    name: "Torsion in",         options: [["", "any"], ["chow", "Chow group"], ["griffiths", "Griffiths group"], ["conditional", "conditional"]] },
  { id: "nonhyp",    name: "Non-hyperelliptic",  options: [["", "any"], ["yes", "proved"], ["no", "not proved"]] },
  { id: "criterion", name: "Decided by",         options: rows => criterionOptions(rows) },
  { id: "keyword",   name: "Keyword",            hint: "a word in the name, proof or methods" },
];

// Returns a test for one field, or null when the text cannot be read (shown as an error).
function fieldTest(id, text, all) {
  const t = text.trim();
  if (!t) return () => true;
  switch (id) {
    case "label": { const q = t.toLowerCase(); return r => labelOf(r).toLowerCase().startsWith(q); }
    case "genus": { const f = parseNumbers(t); return f && (r => f(genusOf(r))); }
    case "dimension": { const f = parseNumbers(t); return f && (r => f(r.dimension)); }
    case "order": { const f = parseNumbers(t); return f && (r => !!r.gap && f(r.gap[0])); }
    case "group": {
      const gap = parseGap(t);
      if (gap) return r => !!r.gap && r.gap[0] === gap[0] && r.gap[1] === gap[1];
      const q = normGroup(t);
      return r => !!r.group && normGroup(r.group) === q;
    }
    case "signature": {
      const nums = t.replace(/^\[?\s*0\s*;/, "").replace(/[\[\]]/g, "").split(/[,\s]+/).filter(Boolean);
      if (!nums.length || nums.some(n => !/^\d+$/.test(n))) return null;
      const want = nums.map(Number).sort((a, b) => a - b).join(",");
      return r => !!r.gap && (r.signature || []).slice().sort((a, b) => a - b).join(",") === want;
    }
    case "status": return r => r.status === t;
    case "nonhyp": return r => !!r.nonhyp?.proved === (t === "yes");
    case "criterion":
      if (t === "@quotient") return r => isQuotient(r);
      if (t === "@member") return r => !!r.parent && !isQuotient(r);
      return r => [r.criterion, ...(r.proofs || []).map(p => p.criterion)].some(c => plainText(c) === plainText(t));
    case "keyword": {
      const words = t.toLowerCase().split(/\s+/);
      return r => {
        const hay = [labelOf(r), r.name, r.description, r.equation, r.proof, r.credit, r.conjecture, r.notes, ...(r.methods || [])].map(plainText).join(" ");
        return words.every(w => hay.includes(w));
      };
    }
  }
  return () => true;
}
// Options of the "Decided by" field: every criterion in the data, then the two relations to another example.
function criterionOptions(rows) {
  const names = [...new Set(rows.flatMap(r => [r.criterion, ...(r.proofs || []).map(p => p.criterion)]).filter(c => c && !/^quotient of/i.test(c)))].sort((a, b) => a.localeCompare(b));
  const opts = [["", "any"], ...names.map(n => [n, n])];
  if (rows.some(r => isQuotient(r))) opts.push(["@quotient", "Quotient of another example"]);
  if (rows.some(r => r.parent && !isQuotient(r))) opts.push(["@member", "Member of a family"]);
  return opts;
}
function loadHidden() {
  try { return new Set(JSON.parse(localStorage.getItem(COLS_KEY)) || []); } catch (e) { return new Set(); }
}
function saveHidden(hidden) {
  try { localStorage.setItem(COLS_KEY, JSON.stringify([...hidden])); } catch (e) {}
}

document.addEventListener("DOMContentLoaded", async () => {
  const root = document.getElementById("catalogue");
  const records = document.getElementById("records");
  if (!root && !records) return;

  let data;
  try { data = await loadExamples(); }
  catch (e) { (root || records).innerHTML = `<p class="notice">${escapeHTML(e.message)}</p>`; typeset(); return; }
  const all = data.examples.slice().sort(compareExamples);
  if (records) renderRecords(records, all);
  if (!root) { typeset(document.querySelector("main")); return; }

  const fixedStatus = document.body.dataset.status || "";
  const fixedGenus = document.body.dataset.genus || "";
  const fixedLocus = document.body.dataset.locus || "";
  const rows = all.filter(r => (!fixedStatus || r.status === fixedStatus) && (!fixedGenus || String(genusOf(r)) === fixedGenus)
    && (!fixedLocus || r.locus));

  root.innerHTML = `
    <div class="controls">
      <button type="button" class="chip" id="search-toggle" aria-controls="search" aria-expanded="false">Search</button>
      <details class="colpick">
        <summary class="chip">Columns</summary>
        <div class="colpick-menu" role="group" aria-label="Columns to show">
          ${COLUMNS.filter(c => !c.fixed).map(c => `<label><input type="checkbox" data-col="${c.id}"> ${c.head}</label>`).join("")}
          <button type="button" class="colpick-all">Show all</button>
        </div>
      </details>
      <button type="button" class="chip" id="graph-toggle" aria-controls="relgraph" aria-expanded="false">Relations</button>
    </div>
    <div class="relgraph" id="relgraph" hidden></div>
    <form class="search" id="search" autocomplete="off" hidden>
      <p class="search-intro">The objects returned will satisfy all of the constraints that you enter.</p>
      <div class="search-grid">
        ${SEARCH_FIELDS.filter(f => !(f.id === "genus" && fixedGenus) && !(f.id === "status" && fixedStatus)).map(f => `
        <label class="search-field">
          <span class="search-name">${f.name}</span>
          ${f.options
            ? `<select name="${f.id}">${(typeof f.options === "function" ? f.options(rows) : f.options).map(([v, l]) => `<option value="${escapeAttr(v)}">${escapeHTML(l)}</option>`).join("")}</select>`
            : `<input type="text" name="${f.id}" placeholder="${escapeAttr(f.hint)}" spellcheck="false">`}
          <span class="search-error" data-error="${f.id}"></span>
        </label>`).join("")}
      </div>
      <button type="reset" class="chip">Clear all</button>
    </form>
    <div class="summary">
      <span id="count"></span>
      <span class="muted">Click a column header to sort, and a row to open the example.</span>
      <a href="#" id="download">Download the data (JSON)</a>
    </div>
    <div class="table-wrap">
      <table id="tbl">
        <thead><tr>${COLUMNS.map(c => c.key
          ? `<th data-col="${c.id}" data-key="${c.key}"${c.cls ? ` class="${c.cls}"` : ""}${c.title ? ` title="${c.title}"` : ""}>${c.head} <span class="arrow"></span></th>`
          : `<th data-col="${c.id}" class="nosort${c.cls ? " " + c.cls : ""}"${c.title ? ` title="${c.title}"` : ""}>${c.head}</th>`).join("")}</tr></thead>
        <tbody></tbody>
      </table>
    </div>
    <p class="muted legend">Decided by: QZ = Qiu–Zhang, Q = Qiu, LS = Laga–Shnidman (criteria (A), (B), Theorem C), LiSh = Lilienfeldt–Shnidman, Lat = Laterveer; * marks a proof giving only a weaker conclusion (e.g. torsion in the Griffiths group).</p>`;
  const tbody = root.querySelector("tbody");
  const state = { key: "label", dir: 1 };
  const form = root.querySelector("#search");
  const orderOf = r => (r.gap ? r.gap[0] : Infinity);

  function render() {
    const tests = [];
    form.querySelectorAll("[name]").forEach(el => {
      const test = fieldTest(el.name, el.value, all);
      const bad = !test;
      el.classList.toggle("invalid", bad);
      form.querySelector(`[data-error="${el.name}"]`).textContent = bad ? `Could not read this; for example: ${SEARCH_FIELDS.find(f => f.id === el.name).hint}` : "";
      if (test) tests.push(test);
    });
    let out = rows.filter(r => tests.every(t => t(r)));
    out = out.slice().sort((a, b) => {
      const tie = compareExamples(a, b);
      if (state.key === "label") return tie * state.dir;
      if (state.key === "genus") return (genusOf(a) - genusOf(b) || tie) * state.dir;
      if (state.key === "dimension") {        // examples with no recorded dimension always sort last
        const da = a.dimension ?? null, db = b.dimension ?? null;
        if (da === null || db === null) return da !== null ? -1 : db !== null ? 1 : tie;
        return (da - db || tie) * state.dir;
      }
      if (state.key === "order") {            // examples with no recorded group always sort last
        if (!a.gap || !b.gap) return a.gap ? -1 : b.gap ? 1 : tie;
        return (a.gap[0] - b.gap[0] || tie) * state.dir;
      }
      return (plainText(a[state.key]).localeCompare(plainText(b[state.key])) || tie) * state.dir;
    });
    tbody.innerHTML = out.map(r => `
      <tr class="row" data-href="example.html?id=${encodeURIComponent(r.id)}" title="${escapeAttr(plainText(r.name).replace(/^./, c => c.toUpperCase()))}">
        <td data-col="label"><a class="label" href="example.html?id=${encodeURIComponent(r.id)}">${escapeHTML(labelOf(r))}</a>${r.type === "family" ? '<span class="tag">family</span>' : ""}${newBadgeHTML(r)}</td>
        <td data-col="genus" class="num">${escapeHTML(r.genus)}</td>
        <td data-col="dimension" class="num">${r.dimension ?? DASH}</td>
        <td data-col="group">${r.group || r.gap ? groupHTML(r) : DASH}</td>
        <td data-col="order" class="num">${r.gap ? r.gap[0] : DASH}</td>
        <td data-col="signature">${signatureHTML(r)}</td>
        <td data-col="status">${statusHTML(r.status, r.conjecture)}${r.locus ? `<a class="tag" href="example.html?id=${encodeURIComponent(r.id)}#locus" title="${escapeAttr("There is a criterion for the " + r.locus.group)}">criterion</a>` : ""}</td>
        <td data-col="nonhyp" class="ctr">${r.nonhyp?.proved ? `<span class="tick" title="${escapeAttr("Proved non-hyperelliptic. " + plainText(r.nonhyp.how))}">✓</span>` : DASH}</td>
        <td data-col="criterion">${decidedShortHTML(r, all)}</td>
      </tr>`).join("") || `<tr><td colspan="${COLUMNS.length}" class="muted">No examples satisfy all of these constraints. <a href="submit.html">Submit one</a>.</td></tr>`;
    document.getElementById("count").textContent = `Showing ${out.length} of ${rows.length} example${rows.length === 1 ? "" : "s"}`;
    root.querySelectorAll("th[data-key] .arrow").forEach(a => a.textContent = "");
    root.querySelector(`th[data-key="${state.key}"] .arrow`).textContent = state.dir > 0 ? "▲" : "▼";
    typeset(tbody);
  }

  // The whole row opens the example's page.
  tbody.addEventListener("click", e => {
    if (e.target.closest("a, button")) return;
    const tr = e.target.closest("tr.row");
    if (tr) location.href = tr.dataset.href;
  });
  root.querySelectorAll("th[data-key]").forEach(th => th.addEventListener("click", () => {
    const k = th.dataset.key;
    state.dir = state.key === k ? -state.dir : 1; state.key = k; render();
  }));
  // Column picker: hidden columns get display:none through a rule per column.
  const hidden = loadHidden();
  const colStyle = document.head.appendChild(document.createElement("style"));
  const boxes = root.querySelectorAll(".colpick input[data-col]");
  function applyColumns() {
    boxes.forEach(b => b.checked = !hidden.has(b.dataset.col));
    colStyle.textContent = [...hidden].map(id => `#tbl [data-col="${id}"] { display: none; }`).join("\n");
  }
  boxes.forEach(b => b.addEventListener("change", () => {
    b.checked ? hidden.delete(b.dataset.col) : hidden.add(b.dataset.col);
    saveHidden(hidden); applyColumns();
  }));
  root.querySelector(".colpick-all").addEventListener("click", () => { hidden.clear(); saveHidden(hidden); applyColumns(); });
  const picker = root.querySelector(".colpick");
  document.addEventListener("click", e => { if (picker.open && !picker.contains(e.target)) picker.open = false; });
  applyColumns();

  // The graph of relations is drawn the first time the Relations button is clicked.
  const graphToggle = root.querySelector("#graph-toggle");
  const graphBox = root.querySelector("#relgraph");
  let graph = null;
  // the graph is as wide as the table (which is only as wide as its columns)
  const tableWrap = root.querySelector(".table-wrap");
  const matchWidth = () => { graphBox.style.width = `${tableWrap.offsetWidth}px`; };
  if (window.ResizeObserver) new ResizeObserver(matchWidth).observe(tableWrap);
  graphToggle.addEventListener("click", () => {
    matchWidth();
    graphBox.hidden = !graphBox.hidden;
    graphToggle.setAttribute("aria-expanded", String(!graphBox.hidden));
    graphToggle.classList.toggle("on", !graphBox.hidden);
    if (!graphBox.hidden) { if (!graph) graph = renderRelationGraph(graphBox, rows); else graph?.refit(); }
  });

  // The search form is hidden until the Search button is clicked.
  // While it is hidden, the button says how many constraints still apply.
  const toggle = root.querySelector("#search-toggle");
  function updateToggle() {
    const open = !form.hidden;
    const active = [...form.querySelectorAll("[name]")].filter(el => el.value.trim()).length;
    toggle.textContent = `Search${!open && active ? ` (${active} constraint${active > 1 ? "s" : ""} active)` : ""}`;
    toggle.setAttribute("aria-expanded", String(open));
    toggle.classList.toggle("on", open || active > 0);
  }
  toggle.addEventListener("click", () => {
    form.hidden = !form.hidden;
    updateToggle();
    if (!form.hidden) form.querySelector("input")?.focus();
  });
  form.addEventListener("input", updateToggle);
  form.addEventListener("change", updateToggle);
  form.addEventListener("reset", () => setTimeout(updateToggle));

  form.addEventListener("input", render);
  form.addEventListener("change", render);
  form.addEventListener("submit", e => e.preventDefault());
  form.addEventListener("reset", () => setTimeout(render));
  // index.html?genus=7 (or any other field name) opens the catalogue with that field filled in.
  new URLSearchParams(location.search).forEach((v, k) => { const el = form.querySelector(`[name="${k}"]`); if (el) el.value = v; });
  updateToggle();
  // Download everything as a JSON file.
  document.getElementById("download").addEventListener("click", e => {
    e.preventDefault();
    const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }));
    const a = Object.assign(document.createElement("a"), { href: url, download: "ceresa-examples.json" });
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
  typeset(document.querySelector("main"));
  render();
});
