// ---------------------------------------------------------------------------
// Site configuration: change REPO to your GitHub "owner/repository".
// ---------------------------------------------------------------------------
const SITE = {
  title: "Vanishing locus of the Ceresa cycle",
  REPO: "your-username/ceresa-vanishing",
  EMAIL: "vanishing_ceresa@proton.me",
};

// ---------------------------------------------------------------------------
// Toolbar. Each entry is one item; "items" is its drop-down list, and every
// line in a list opens its own page. To add a line: create the page (copy an
// existing one, e.g. genus3.html) and add ["my-page.html", "Label"].
// ---------------------------------------------------------------------------
const NAV = [
  { label: "Catalogue", href: "index.html", section: "catalogue", items: [
      ["index.html", "All examples"],
      ["genus3.html", "Genus 3"],
      ["chow.html", "Chow group"],
      ["griffiths.html", "Griffiths group"],
      ["conditional.html", "Conditional"],
      ["locus.html", "Families with a criterion"],
  ]},
  { label: "Vanishing criteria", href: "criteria.html", section: "criteria", items: [
      ["non-hyperelliptic.html", "Testing non-hyperellipticity"],
      ["criteria.html", "Vanishing criteria"],
      ["implementation.html", "Implementation"],
  ]},
  { label: "Open questions", href: "questions.html", section: "questions" },
  { label: "Submit an example", href: "submit.html", section: "submit" },
  { label: "About", href: "about.html", section: "about", items: [
      ["about.html", "About"],
      ["conventions.html", "Conventions"],
      ["references.html", "References"],
  ]},
];

// Where the Ceresa cycle of an example is torsion ("status" in data/examples.js).
const STATUS = {
  chow:        { label: "Chow group",      long: "Torsion in the Chow group (so also in the Griffiths group)" },
  griffiths:   { label: "Griffiths group", long: "Torsion in the Griffiths group" },
  conditional: { label: "Conditional",     long: "Torsion assuming a conjecture" },
};

function statusHTML(value, extra) {
  const s = STATUS[value];
  if (!s) return "";
  return `<span class="pill ${value}" title="${escapeAttr(s.long + (extra ? ": " + extra : ""))}">${s.label}</span>`;
}

function escapeHTML(s) {
  return String(s ?? "").replace(/[&<>]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));
}
function escapeAttr(s) { return escapeHTML(s).replace(/"/g, "&quot;"); }

function issueURL(template, title) {
  const q = new URLSearchParams();
  if (template) q.set("template", template);
  if (title) q.set("title", title);
  return `https://github.com/${SITE.REPO}/issues/new?${q}`;
}

// Shared toolbar and footer
function renderChrome() {
  const section = document.body.dataset.section || "catalogue";
  const here = location.pathname.split("/").pop() || "index.html";
  const nav = NAV.map((it, i) => {
    const active = it.section === section ? " active" : "";
    if (!it.items) return `<div class="nav-item${active}"><a class="nav-btn" href="${it.href}">${it.label}</a></div>`;
    const list = it.items.map(([href, label]) =>
      `<li><a href="${href}"${href === here ? ' aria-current="page"' : ""}>${label}</a></li>`).join("");
    return `<div class="nav-item${active}">
      <button class="nav-btn" aria-expanded="false" aria-controls="menu-${i}">${it.label}<span class="caret"></span></button>
      <ul class="nav-menu" id="menu-${i}">${list}</ul></div>`;
  }).join("");
  const header = document.querySelector("header.site");
  if (header) {
    header.innerHTML = `<div class="inner"><a class="brand" href="index.html">${SITE.title}</a><nav>${nav}</nav></div>`;
    const closeAll = except => header.querySelectorAll(".nav-item.open").forEach(el => {
      if (el !== except) { el.classList.remove("open"); el.querySelector(".nav-btn").setAttribute("aria-expanded", "false"); }
    });
    header.addEventListener("click", e => {
      const btn = e.target.closest("button.nav-btn");
      if (btn) {
        const item = btn.parentElement;
        closeAll(item);
        btn.setAttribute("aria-expanded", String(item.classList.toggle("open")));
      } else if (e.target.closest(".nav-menu a")) closeAll();
    });
    document.addEventListener("click", e => { if (!e.target.closest(".nav-item")) closeAll(); });
    document.addEventListener("keydown", e => { if (e.key === "Escape") closeAll(); });
  }
  const footer = document.querySelector("footer");
  if (footer) footer.innerHTML =
    `<a href="submit.html">Submit an example</a><a href="mailto:${SITE.EMAIL}">${SITE.EMAIL}</a><a href="https://github.com/${SITE.REPO}">Source on GitHub</a>`;
  document.querySelectorAll("a[data-issue]").forEach(a => { a.href = issueURL(a.dataset.issue, a.dataset.title); });
}

function typeset(el) {
  if (window.renderMathInElement) {
    renderMathInElement(el || document.body, {
      delimiters: [
        { left: "$$", right: "$$", display: true },
        { left: "\\[", right: "\\]", display: true },
        { left: "$", right: "$", display: false },
        { left: "\\(", right: "\\)", display: false },
      ],
      throwOnError: false,
      // \htmlClass is used to colour the parameters of a family in its equation.
      trust: ctx => ctx.command === "\\htmlClass",
      strict: false,
    });
  }
}

// The data lives in data/examples.js (loaded by a <script> tag), so the site
// also works when you open the files directly, without a server.
function loadExamples() {
  if (window.CERESA_EXAMPLES && !window.CERESA_EXAMPLES._labelled) {
    assignLabels(window.CERESA_EXAMPLES.examples);
    Object.defineProperty(window.CERESA_EXAMPLES, "_labelled", { value: true });
  }
  return window.CERESA_EXAMPLES
    ? Promise.resolve(window.CERESA_EXAMPLES)
    : Promise.reject(new Error("Could not load data/examples.js. Check the file for a typo (a missing comma or quote)."));
}

// ---------------------------------------------------------------------------
// References. A citation such as [QZ24] or [QZ24, Lemma 3.1.1] in the text of a page,
// with a key from the "references" list in data/examples.js, links to a "References"
// section that is added at the end of the page, listing the cited works in order.
// Pages that build their own list (example.html) or are one (references.html) set
// data-no-refs on <body>.
// ---------------------------------------------------------------------------
function addPageReferences(scope) {
  const all = window.CERESA_EXAMPLES?.references;
  if (!all || !scope) return;
  const keys = Object.keys(all).sort((a, b) => b.length - a.length).map(k => k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const re = new RegExp(`\\[(${keys.join("|")})((?:, [^\\]]*)?)\\]`, "g");
  const has = new RegExp(re.source);
  const walker = document.createTreeWalker(scope, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (walker.nextNode()) {
    const n = walker.currentNode;
    if (has.test(n.data) && !n.parentElement.closest("a, .katex, script, pre, code, .knowl-box, .page-refs")) nodes.push(n);
  }
  const cited = [];
  nodes.forEach(n => {
    const span = document.createElement("span");
    span.innerHTML = escapeHTML(n.data).replace(re, (m, k) => {
      if (!cited.includes(k)) cited.push(k);
      return `<a href="#ref-${k}">${m}</a>`;
    });
    n.replaceWith(...span.childNodes);
  });
  if (!cited.length) return;
  const h = document.createElement("h2");
  h.id = "references";
  h.textContent = "References";
  const ul = document.createElement("ul");
  ul.className = "refs page-refs";
  ul.innerHTML = cited.map(k => {
    const r = all[k], t = escapeHTML(r.text);
    return `<li id="ref-${escapeAttr(k)}"><span class="muted">[${escapeHTML(k)}]</span> ${r.url ? `<a href="${escapeAttr(r.url)}">${t}</a>` : t}</li>`;
  }).join("");
  scope.append(h, ul);
}

// Table of contents: pages with data-toc on <body> get a list of their sections (h2, and h3 under them),
// placed after the introduction. Headings need an id.
function addTOC(main) {
  const heads = [...main.querySelectorAll("h2[id], h3[id]")];
  if (heads.length < 2) return;
  const items = [];
  heads.forEach(h => {
    if (h.tagName === "H3" && items.length) items[items.length - 1].subs.push(h);
    else items.push({ h, subs: [] });
  });
  const a = h => `<a href="#${h.id}">${escapeHTML(h.textContent)}</a>`;
  const nav = document.createElement("nav");
  nav.className = "toc";
  nav.innerHTML = '<p class="toc-title">Contents</p><ol>' + items.map(it =>
    `<li>${a(it.h)}${it.subs.length ? `<ol>${it.subs.map(h => `<li>${a(h)}</li>`).join("")}</ol>` : ""}</li>`).join("") + "</ol>";
  const first = main.querySelector("h2");
  first.parentNode.insertBefore(nav, first);
}

// A "Copy" button on every code block.
function addCopyButtons(main) {
  if (!main) return;
  main.querySelectorAll("pre").forEach(pre => {
    if (pre.parentElement.classList.contains("code-wrap")) return;
    const wrap = document.createElement("div");
    wrap.className = "code-wrap";
    pre.replaceWith(wrap);
    wrap.appendChild(pre);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "copy-btn";
    btn.textContent = "Copy";
    btn.setAttribute("aria-label", "Copy the code to the clipboard");
    btn.addEventListener("click", async () => {
      const text = pre.innerText.replace(/\n$/, "");
      let ok = false;
      try { await navigator.clipboard.writeText(text); ok = true; }
      catch (e) {
        const ta = document.createElement("textarea");
        ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
        document.body.appendChild(ta); ta.select();
        try { ok = document.execCommand("copy"); } catch (e2) {}
        ta.remove();
      }
      btn.textContent = ok ? "Copied" : "Copy failed";
      setTimeout(() => { btn.textContent = "Copy"; }, 1500);
    });
    wrap.appendChild(btn);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderChrome();
  if (!document.body.hasAttribute("data-no-refs")) addPageReferences(document.querySelector("main"));
  if (document.body.hasAttribute("data-toc")) addTOC(document.querySelector("main"));
  addCopyButtons(document.querySelector("main"));
  if (!document.body.dataset.deferMath) typeset();
});

// ---------------------------------------------------------------------------
// Labels and groups.
//   label            = genus.groupidentifier.kind number      e.g. 3.48-33.01, 3.504-156.11
//   group identifier = S when the criterion is a Shimura-curve one, modular curves included (not given by a group); otherwise
//                      GAP id [N,i] written N-i: of Aut(C) itself, or for a quotient, of the
//                      automorphism group of the curve it is a quotient of ("?" when not recorded)
//   kind             = 1 for a quotient of another example ("parent" with relation "Quotient of"),
//                      0 for a direct application of a criterion
//   number           = 1, 2, 3, ... among the examples with the same genus, group and kind,
//                      in the order of the data file (so add new examples at the end)
// An entry may set "label" itself; otherwise it is built as above.
// ---------------------------------------------------------------------------
const isQuotient = r => /^quotient/i.test(r.parent?.relation || "");
function baseLabel(r, examples) {
  const source = isQuotient(r) ? (examples || []).find(x => x.id === r.parent.id) : r;
  const gap = source?.gap;
  // A curve decided by a Shimura-curve criterion, not by its automorphism group, gets S in place of the group.
  // Modular curves are Shimura curves, so a modular-curve criterion counts too.
  const group = /shimura|modular/i.test(source?.criterion || "") ? "S" : gap ? `${gap[0]}-${gap[1]}` : "?";
  return `${r.genus}.${group}.${isQuotient(r) ? 1 : 0}`;
}
function assignLabels(examples) {
  const seen = {};
  examples.forEach(r => {
    const b = baseLabel(r, examples);
    seen[b] = (seen[b] || 0) + 1;
    r._label = `${b}${seen[b]}`;
  });
}
function labelOf(r) { return r.label || r._label || `${baseLabel(r)}1`; }
// Group column: the symbol if there is one (C_n for cyclic groups), otherwise the GAP id.
function groupHTML(r) {
  if (r.group) return `$${r.group}$`;
  if (r.gap) return `[${r.gap[0]},${r.gap[1]}]`;
  return '<span class="muted">not recorded</span>';
}
// Family page on the LMFDB (it exists for quotient genus 0 and small genus).
function lmfdbURL(r) {
  if (!r.gap || !(r.signature || []).length) return "";
  return `https://www.lmfdb.org/HigherGenus/C/Aut/${r.genus}.${r.gap[0]}-${r.gap[1]}.${r.orbitGenus || 0}.${r.signature.join("-")}`;
}
// Order: genus, then group order, then group number, then signature.
function compareExamples(a, b) {
  const key = r => [Number(r.genus) || 0, r.gap ? r.gap[0] : Infinity, r.gap ? r.gap[1] : 0];
  const x = key(a), y = key(b);
  for (let i = 0; i < 3; i++) if (x[i] !== y[i]) return x[i] - y[i];
  return labelOf(a).localeCompare(labelOf(b), undefined, { numeric: true });
}

// "Decided by" column. When an example is obtained from another one (a quotient, say),
// give it  "parent": { "id": "<id of the other example>", "relation": "Quotient of" }
// and the column shows the relation with a link to that example's label.
// Gonality over an algebraically closed field: r.gonality = { value, how } if recorded; otherwise
// it is filled in for non-hyperelliptic curves of genus 3 and 4, where it is always 3.
function gonalityOf(r) {
  if (r.gonality) return r.gonality;
  if (!r.nonhyp?.proved) return null;
  if (r.genus === 3) return { value: 3, how: "a non-hyperelliptic curve of genus $3$ is a plane quartic, and projection from a point of the curve has degree $3$" };
  if (r.genus === 4) return { value: 3, how: "the canonical model lies on a quadric in $\\mathbb{P}^3$, and a line of a ruling of the quadric meets the curve in $3$ points" };
  return null;
}
function gonalityHTML(r) {
  const g = gonalityOf(r);
  if (!g) return "";
  return `$${g.value}$${g.how ? "*" : ""}`;
}
// Short names of the criteria for the catalogue table (the full name is shown on hover and on the example page).
const CRITERION_ABBREV = [
  [/^Qiu–Zhang \(Shimura curves\)/, "QZ (Shimura)"], [/^Qiu–Zhang/, "QZ"],
  [/^Qiu \(modular curves\)/, "Q (modular)"], [/^Qiu \(Shimura curves\)/, "Q (Shimura)"],
  [/^Laga–Shnidman, Theorem C/, "LS (C)"], [/^Laga–Shnidman, bielliptic criterion/, "LS (bielliptic)"], [/^Laga–Shnidman/, "LS"],
  [/^Lilienfeldt–Shnidman/, "LiSh"], [/^Laterveer/, "Lat"],
];
function abbrevCriterion(c) {
  for (const [re, short] of CRITERION_ABBREV) if (re.test(c)) return c.replace(re, short);
  return c;
}
const labelLink = (x, cls = "label") => `<a class="${cls}" href="example.html?id=${encodeURIComponent(x.id)}">${escapeHTML(labelOf(x))}</a>`;
// Every criterion deciding r, abbreviated: the main one, then those of r.proofs (in the order of the entry).
function decidedShortHTML(r, examples) {
  const find = id => examples.find(x => x.id === id);
  const items = [];
  const one = (criterion, via) => {
    if (via && find(via)) return `quotient of ${labelLink(find(via))}`;
    return `<span title="${escapeAttr(criterion)}">${escapeHTML(abbrevCriterion(criterion))}</span>`;
  };
  const p = r.parent && find(r.parent.id);
  if (p && isQuotient(r)) items.push(`quotient of ${labelLink(p)}`);
  else if (r.criterion) items.push(one(r.criterion) + (p ? ` (${escapeHTML((r.parent.relation || "from").toLowerCase())} ${labelLink(p)})` : ""));
  (r.proofs || []).forEach(x => items.push(one(x.criterion || "", x.via) + (x.status && x.status !== r.status ? `<sup title="torsion only in the ${escapeAttr(x.status)} sense">*</sup>` : "")));
  return items.join(", ");
}
function decidedHTML(r, examples) {
  const p = r.parent && examples.find(x => x.id === r.parent.id);
  if (!p) return escapeHTML(r.criterion);
  const rel = `${escapeHTML(r.parent.relation || "From")} <a class="label" href="example.html?id=${encodeURIComponent(p.id)}">${escapeHTML(labelOf(p))}</a>`;
  // A member of a family is decided by a criterion: show it, with the family in brackets.
  if (!isQuotient(r) && r.criterion) return `${escapeHTML(r.criterion)} (${rel.replace(/^M/, "m")})`;
  return rel;
}

// NEW badge: shown for 3 months after the date in r.added ("YYYY-MM-DD").
function isNew(r, now = new Date()) {
  if (!r.added) return false;
  const end = new Date(r.added + "T00:00:00");
  if (isNaN(end)) return false;
  end.setMonth(end.getMonth() + 3);
  return now < end;
}
function newBadgeHTML(r) {
  if (!isNew(r)) return "";
  return `<svg class="new-badge" width="44" height="26" viewBox="0 0 100 60" role="img" aria-label="New"><title>Added ${escapeHTML(r.added)}</title>`
    + `<polygon fill="#E24B4A" points="98,30 83.4,32.9 94.4,40.7 78.3,38.3 83.9,49.8 68.9,42.5 68.4,55.9 56.6,44.7 50,58 43.4,44.7 31.6,55.9 31.1,42.5 16.1,49.8 21.7,38.3 5.6,40.7 16.6,32.9 2,30 16.6,27.1 5.6,19.3 21.7,21.7 16.1,10.2 31.1,17.5 31.6,4.1 43.4,15.3 50,2 56.6,15.3 68.4,4.1 68.9,17.5 83.9,10.2 78.3,21.7 94.4,19.3 83.4,27.1"/>`
    + `<text x="50" y="37" text-anchor="middle" font-size="20" font-weight="700" fill="#FAC775" style="font-family: Arial, Helvetica, sans-serif;">NEW</text></svg>`;
}
