// Builds the records (home page) and the catalogue list from data/examples.js.
//
//   <div id="records"></div>     number of examples and highest genus
//   <div id="catalogue"></div>   the examples, in three parts from top to bottom:
//       the filters        which examples (they apply to every view)
//       the views          how they are shown: the table, or a diagram of their relations (assets/relgraph.js)
//       the view itself    with what belongs to it only, e.g. the choice of the columns for the table
//
// A page shows a subset when its <body> has data-status="chow|griffiths|conditional"
// and/or data-genus="3". No page of the toolbar uses this at present.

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
  return sig.length ? `$[${r.orbitGenus || 0};\\,${sig.join(",")}]$` : `$[${escapeHTML(r.genus)};\\,-]$`;
}
// The table's columns. "Label" is always shown; the others can be hidden with the Columns menu above the table,
// and the choice is remembered in this browser. "knowl" makes the header open that definition (for columns without "key").
const COLUMNS = [
  { id: "label",     head: "Label",                key: "label",     fixed: true },
  { id: "genus",     head: "Genus",                key: "genus",     cls: "num" },
  { id: "dimension", head: "Dim.",                 key: "dimension", cls: "num", title: "Dimension of the locus in the moduli space M_g (0 for a single curve)" },
  { id: "group",     head: "$\\mathrm{Aut}(C)$", key: "group" },
  { id: "order",     head: "Order",                key: "order",     cls: "num" },
  { id: "signature", head: "Signature",            knowl: "signature" },
  { id: "status",    head: "Torsion in",           key: "status" },
  { id: "nonhyp",    head: "Non-hyp.",             cls: "ctr",       title: "Proved non-hyperelliptic" },
  { id: "criterion", head: "Decided by",           key: "criterion", title: "Everything that decides the example. QZ = Qiu–Zhang; LS(A), LS(B), LS(C) = Laga–Shnidman, criteria A and B, Theorem C; t-d(A), t-d(B) = top-down criterion, Chow and Griffiths versions; b-u(A), b-u(B) = bottom-up criterion, likewise; Quot.X = quotient of X; Q = Qiu; LiSh = Lilienfeldt–Shnidman; Lat = Laterveer; EN = Eskandari–Nemoto; * = a weaker conclusion" },
];
const COLS_KEY = "ceresa-hidden-columns";

// ---------------------------------------------------------------------------
// Search form. Every field is a constraint; an example is shown only if it
// satisfies all the filled-in fields. The fields with "main" are always visible, the others are under "More filters".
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

const SEARCH_FIELDS = [
  { id: "keyword",   name: "Search",             main: true, hint: "Label, name or keyword" },
  { id: "genus",     name: "Genus",              main: true, options: rows => [["", "any"], ...[...new Set(rows.map(genusOf))].sort((a, b) => a - b).map(g => [String(g), String(g)])] },
  { id: "status",    name: "Torsion in",         main: true, options: [["", "any"], ["chow", "Chow group"], ["griffiths", "Griffiths group"], ["conditional", "conditional"]] },
  { id: "genera",    name: "Several genera",     hint: "3,5 or 4-7" },
  { id: "dimension", name: "Dimension of the locus", hint: "0, or 1-3" },
  { id: "order",     name: "Order of the group", hint: "504, or 100-" },
  { id: "signature", name: "Signature",          hint: "2,3,7 (orders of the branch points)" },
  { id: "criterion", name: "Decided by",         options: (rows, all) => criterionOptions(rows, all) },
];

// Returns a test for one field, or null when the text cannot be read (shown as an error).
function fieldTest(id, text, all) {
  const t = text.trim();
  if (!t) return () => true;
  switch (id) {
    case "genus": case "genera": { const f = parseNumbers(t); return f && (r => f(genusOf(r))); }
    case "dimension": { const f = parseNumbers(t); return f && (r => f(r.dimension)); }
    case "order": { const f = parseNumbers(t); return f && (r => !!r.gap && f(r.gap[0])); }
    case "signature": {
      const nums = t.replace(/^\[?\s*0\s*;/, "").replace(/[\[\]]/g, "").split(/[,\s]+/).filter(Boolean);
      if (!nums.length || nums.some(n => !/^\d+$/.test(n))) return null;
      const want = nums.map(Number).sort((a, b) => a - b).join(",");
      return r => !!r.gap && (r.signature || []).slice().sort((a, b) => a - b).join(",") === want;
    }
    case "status": return r => r.status === t;
    case "criterion":
      if (t === "@member") return r => !!r.parent && !isQuotient(r);
      return r => decidedCodes(r, all).some(d => d.code === t);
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
// Options of the "Decided by" field: every code in use, then the members of a family.
function criterionOptions(rows, all) {
  const names = new Map(rows.flatMap(r => decidedCodes(r, all)).map(d => [d.code, d.name]));
  const opts = [["", "any"], ...[...names].sort((a, b) => a[0].localeCompare(b[0])).map(([code, name]) => [code, `${code} – ${name}`])];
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

  const fields = SEARCH_FIELDS.filter(f => !(/^gen/.test(f.id) && fixedGenus) && !(f.id === "status" && fixedStatus));
  const optionsOf = f => (typeof f.options === "function" ? f.options(rows, all) : f.options);
  const control = f => f.options
    ? `<select name="${f.id}">${optionsOf(f).map(([v, l]) => `<option value="${escapeAttr(v)}">${escapeHTML(l)}</option>`).join("")}</select>`
    : `<input type="${f.id === "keyword" ? "search" : "text"}" name="${f.id}" placeholder="${escapeAttr(f.hint)}" spellcheck="false"${f.id === "keyword" ? ` aria-label="${f.name}"` : ""}>`;
  // The views: the table, then the diagrams when there are relations to draw.
  const views = [{ id: "table", name: "Table" }, ...(relationEdges(rows).length ? RELATION_VIEWS : [])];

  root.innerHTML = `
    <form class="filters" id="filters" role="search" autocomplete="off">
      <div class="filters-main">
        ${fields.filter(f => f.main).map(f => f.options ? `<label>${f.name} ${control(f)}</label>` : control(f)).join("")}
        <button type="button" class="chip" id="more-toggle" aria-controls="more-filters" aria-expanded="false">More filters</button>
      </div>
      <div class="filters-more" id="more-filters" hidden>
        ${fields.filter(f => !f.main).map(f => `
        <label class="search-field">
          <span class="search-name">${f.name}</span>
          ${control(f)}
          <span class="search-error" data-error="${f.id}"></span>
        </label>`).join("")}
      </div>
      <div class="filter-tags" id="filter-tags" role="group" aria-label="Filters in use" hidden></div>
    </form>
    ${views.length > 1 ? `<div class="views" role="group" aria-label="How to show the examples">
      ${views.map(v => `<button type="button" data-view="${v.id}">${v.name}</button>`).join("")}
    </div>` : ""}
    <div class="results">
    <div class="summary">
      <span id="count" role="status"></span>
      <span class="muted table-only">Click a header to sort, a row to open the example.</span>
      <span class="summary-tools">
        <details class="colpick table-only">
          <summary class="chip">Columns</summary>
          <div class="colpick-menu" role="group" aria-label="Columns to show">
            ${COLUMNS.filter(c => !c.fixed).map(c => `<label><input type="checkbox" data-col="${c.id}"> ${c.head}</label>`).join("")}
            <button type="button" class="colpick-all">Show all</button>
          </div>
        </details>
        <a href="#" id="download" title="Every example and reference, whatever the filters, as a JSON file">Download all the data</a>
      </span>
    </div>
    <div class="relgraph" id="relgraph" hidden></div>
    <div class="table-wrap">
      <table id="tbl">
        <thead><tr>${COLUMNS.map(c => c.key
          ? `<th data-col="${c.id}" data-key="${c.key}"${c.cls ? ` class="${c.cls}"` : ""}${c.title ? ` title="${c.title}"` : ""}>${c.head} <span class="arrow"></span></th>`
          : `<th data-col="${c.id}" class="nosort${c.cls ? " " + c.cls : ""}"${c.title ? ` title="${c.title}"` : ""}>${c.knowl ? `<a class="knowl" data-knowl="${c.knowl}" href="#" role="button">${c.head}</a>` : c.head}</th>`).join("")}</tr></thead>
        <tbody></tbody>
      </table>
    </div>
    <p class="muted legend table-only">Decided by: QZ = Qiu–Zhang; LS(A), LS(B), LS(C) = Laga–Shnidman, criteria A and B, Theorem C; t-d(A), t-d(B) = top-down criterion, Chow and Griffiths versions; b-u(A), b-u(B) = bottom-up criterion, likewise; Quot.X = quotient of X; Q = Qiu; LiSh = Lilienfeldt–Shnidman; Lat = Laterveer; EN = Eskandari–Nemoto; * = a proof giving a weaker conclusion than the column “Torsion in”; – = no criterion recorded.</p>
    </div>`;
  const tbody = root.querySelector("tbody");
  const state = { key: "label", dir: 1 };
  const form = root.querySelector("#filters");
  const orderOf = r => (r.gap ? r.gap[0] : Infinity);

  let matches = null;                       // ids of the examples satisfying the filters; null when no filter is in use
  let view = "table", diagram = null;       // the diagrams are built the first time one of them is shown

  function showCount() {
    const total = `${rows.length} example${rows.length === 1 ? "" : "s"}`;
    document.getElementById("count").textContent = !matches ? total : `${matches.size} of ${total}${view === "table" ? "" : "; the others are faded"}`;
  }
  const decidedText = r => plainText(decidedShortHTML(r, all));
  function render() {
    const tests = [];
    let filtered = false;
    form.querySelectorAll("[name]").forEach(el => {
      const test = fieldTest(el.name, el.value, all), bad = !test, error = form.querySelector(`[data-error="${el.name}"]`);
      el.classList.toggle("invalid", bad);
      if (error) error.textContent = bad ? `Could not read this; for example: ${SEARCH_FIELDS.find(f => f.id === el.name).hint}` : "";
      if (test) { tests.push(test); filtered = filtered || !!el.value.trim(); }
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
      if (state.key === "criterion") return (decidedText(a).localeCompare(decidedText(b)) || tie) * state.dir;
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
        <td data-col="status">${statusHTML(r.status, r.conjecture)}</td>
        <td data-col="nonhyp" class="ctr">${r.nonhyp?.proved ? `<span class="tick" title="${escapeAttr("Proved non-hyperelliptic. " + plainText(r.nonhyp.how))}">✓</span>` : DASH}</td>
        <td data-col="criterion">${decidedShortHTML(r, all)}</td>
      </tr>`).join("") || `<tr><td colspan="${COLUMNS.length}" class="muted">No examples satisfy all of these constraints. <a href="submit.html">Submit one</a>.</td></tr>`;
    matches = filtered ? new Set(out.map(r => r.id)) : null;
    if (diagram) diagram.setMatches(matches);
    showCount();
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

  // The views. The choice lasts until the browser is closed, so that coming back from the page of an example shows
  // the same view; ?view=nested in the address opens a view directly.
  const VIEW_KEY = "ceresa-view", params = new URLSearchParams(location.search);
  const results = root.querySelector(".results"), graphBox = root.querySelector("#relgraph");
  const viewButtons = root.querySelectorAll(".views [data-view]");
  function showView(id) {
    view = views.some(v => v.id === id) ? id : "table";
    results.dataset.view = view;
    viewButtons.forEach(b => b.setAttribute("aria-pressed", String(b.dataset.view === view)));
    root.querySelector(".table-wrap").hidden = view !== "table";
    root.querySelectorAll(".table-only").forEach(el => { el.hidden = view !== "table"; });
    graphBox.hidden = view === "table";
    if (view !== "table") {
      if (!diagram) { diagram = renderRelationGraph(graphBox, rows); diagram.setMatches(matches); }
      diagram.show(view);
    }
    showCount();
  }
  viewButtons.forEach(b => b.addEventListener("click", () => {
    try { sessionStorage.setItem(VIEW_KEY, b.dataset.view); } catch (e) {}
    const url = new URL(location.href);     // a view asked for in the address no longer applies
    url.searchParams.delete("view");
    if (url.href !== location.href) try { history.replaceState(history.state, "", url); } catch (e) {}
    showView(b.dataset.view);
  }));

  // The filters in use, as tags that remove them when clicked.
  const more = root.querySelector("#more-filters"), moreToggle = root.querySelector("#more-toggle"), tags = root.querySelector("#filter-tags");
  moreToggle.addEventListener("click", () => {
    more.hidden = !more.hidden;
    moreToggle.textContent = more.hidden ? "More filters" : "Fewer filters";
    moreToggle.setAttribute("aria-expanded", String(!more.hidden));
    if (!more.hidden) more.querySelector("input")?.focus();
  });
  function showTags() {
    const used = [...form.querySelectorAll("[name]")].filter(el => el.value.trim());
    tags.hidden = !used.length;
    tags.innerHTML = used.map(el => {
      const name = fields.find(f => f.id === el.name).name, value = el.tagName === "SELECT" ? el.selectedOptions[0].textContent : el.value.trim();
      const bad = el.classList.contains("invalid");
      return `<button type="button" class="filter-tag${bad ? " invalid" : ""}" data-field="${el.name}" aria-label="Remove the filter ${escapeAttr(`${name}: ${value}`)}">${escapeHTML(name)}: <b>${escapeHTML(value)}</b>${bad ? " (not understood)" : ""} <span aria-hidden="true">✕</span></button>`;
    }).join("") + '<button type="reset" class="filter-clear">Clear all</button>';
  }
  tags.addEventListener("click", e => {
    const tag = e.target.closest("[data-field]");
    if (!tag) return;
    form.querySelector(`[name="${tag.dataset.field}"]`).value = "";
    update();
    (tags.querySelector("button") || form.querySelector("[name]")).focus();
  });
  // The address of the page always contains the filters: they are still there when one comes back from an example,
  // and the address can be sent to somebody.
  function keepInAddress() {
    const url = new URL(location.href);
    form.querySelectorAll("[name]").forEach(el => { const v = el.value.trim(); v ? url.searchParams.set(el.name, v) : url.searchParams.delete(el.name); });
    if (url.href !== location.href) try { history.replaceState(history.state, "", url); } catch (e) {}
  }
  const update = () => { render(); showTags(); keepInAddress(); };
  form.addEventListener("input", update);
  form.addEventListener("submit", e => e.preventDefault());
  form.addEventListener("reset", () => setTimeout(() => { update(); form.querySelector("[name]").focus(); }));
  // index.html?genus=7 (or any other field name) opens the catalogue with that field filled in.
  // Several genera (?genus=4-7) are not in the list of that field, but have a field of their own.
  params.forEach((v, k) => {
    const el = [...form.querySelectorAll("[name]")].find(x => x.name === k);
    if (!el) return;
    el.value = v;
    if (k === "genus" && el.value !== v) { el.value = ""; form.querySelector('[name="genera"]').value = v; }
  });
  // Download everything as a JSON file.
  document.getElementById("download").addEventListener("click", e => {
    e.preventDefault();
    const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }));
    const a = Object.assign(document.createElement("a"), { href: url, download: "ceresa-examples.json" });
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
  typeset(document.querySelector("main"));
  update();
  let last = null;
  try { last = sessionStorage.getItem(VIEW_KEY); } catch (e) {}
  showView(params.get("view") || last || "table");
});
