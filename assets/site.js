// ---------------------------------------------------------------------------
// Site configuration: change REPO to your GitHub "owner/repository".
// ---------------------------------------------------------------------------
const SITE = {
  title: "Vanishing locus of the Ceresa cycle",
  REPO: "VanishingCeresa/database",
  EMAIL: "vanishing_ceresa@proton.me",
};

// ---------------------------------------------------------------------------
// Toolbar. Each entry is one item; "items" is its drop-down list, and every
// line in a list opens its own page. To add a line: create the page (copy an
// existing one, e.g. questions.html) and add ["my-page.html", "Label"].
// ---------------------------------------------------------------------------
const NAV = [
  { label: "Catalogue", href: "index.html", section: "catalogue", items: [
      ["index.html", "All examples"],
      ["challenges.html", "Challenges"],
      ["useful-curves.html", "Useful curves"],
  ]},
  { label: "Vanishing criteria", href: "criteria.html", section: "criteria", items: [
      ["criteria.html", "Vanishing criteria"],
      ["non-hyperelliptic.html", "Testing non-hyperellipticity"],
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

// Page addresses (?id=...) that were changed, old: new. A visitor who follows an old link is sent to the new address.
const RENAMED = {
  "x21": "g21-order-384",
  "x5a-klein": "g21-quotient-g5-c2c2",
  "x5b-cyclic": "g21-quotient-g5-c4",
  "g6-sporadic-g19": "g19-quotient-g6",
  "s3-quartic-u13": "s3-quartic",
  "u14": "sg162-19-member",
  "els-surviving-g3": "ls-d12-reflection-member",
  "g6c-quotient-g3": "g6-quotient-g3",
  "picard-t0": "sg162-19-limit",
};
function followRenamed(id) {
  if (!Object.hasOwn(RENAMED, id)) return false;
  location.replace(`${location.pathname.split("/").pop()}?id=${encodeURIComponent(RENAMED[id])}${location.hash}`);
  return true;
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
    header.innerHTML = `<div class="inner"><a class="brand" href="index.html">${SITE.title}</a><nav>${nav}</nav>
      <button type="button" class="theme-btn">
        <svg class="moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7z"/></svg>
        <svg class="sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/></svg>
      </button></div>`;
    const themeButton = header.querySelector(".theme-btn");
    THEME.label(themeButton);
    themeButton.addEventListener("click", THEME.toggle);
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
//   label     = genus.dimension.letter      e.g. 3.0.a, 3.0.b, 3.1.a
//   dimension = dimension of the family ("dimension" in the data file); 0 for a single curve
//   letter    = a, b, c, ... (then aa, ab, ...) among the examples with the same genus and dimension,
//               in the order of the data file (so add new examples at the end). It is always written,
//               even for the only example of its kind, so that a label does not change when another is added.
// An entry may set "label" itself; otherwise it is built as above.
// ---------------------------------------------------------------------------
function letters(n) {   // 1 -> a, 26 -> z, 27 -> aa
  let s = "";
  for (; n > 0; n = Math.floor((n - 1) / 26)) s = String.fromCharCode(97 + (n - 1) % 26) + s;
  return s;
}
function assignLabels(examples) {
  const seen = {};
  examples.forEach(r => {
    const base = `${r.genus}.${r.dimension ?? "?"}`;
    r._rank = seen[base] = (seen[base] || 0) + 1;
    r._label = `${base}.${letters(r._rank)}`;
  });
}
function labelOf(r) { return r.label || r._label; }
const isQuotient = r => /^quotient/i.test(r.parent?.relation || "");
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
// Order of the labels: genus, then dimension (not recorded: last), then letter.
function compareExamples(a, b) {
  const key = r => [Number(r.genus) || 0, r.dimension ?? Infinity, r._rank];
  const x = key(a), y = key(b);
  for (let i = 0; i < 3; i++) if (x[i] !== y[i]) return x[i] - y[i];
  return 0;
}

// "Decided by" column. When an example is obtained from another one (a quotient, say),
// give it  "parent": { "id": "<id of the other example>", "relation": "Quotient of" }
// and the column shows the relation with a link to that example's label.
// Codes of the criteria for the catalogue table: [criterion in the data, code, explanation].
const CRITERION_CODES = [
  [/^Qiu–Zhang/, "QZ", "Qiu–Zhang"],
  [/^Qiu \(/, "Q", "Qiu"],
  [/^Laga–Shnidman \(A\)/, "LS(A)", "Laga–Shnidman, criterion A"],
  [/^Laga–Shnidman \(B\)/, "LS(B)", "Laga–Shnidman, criterion B"],
  [/^Laga–Shnidman, (Theorem C|bielliptic criterion)/, "LS(C)", "Laga–Shnidman, Theorem C (Picard curves)"],
  [/^Lilienfeldt–Shnidman/, "LiSh", "Lilienfeldt–Shnidman"],
  [/^Laterveer/, "Lat", "Laterveer"],
  [/^Eskandari–Nemoto/, "EN", "Eskandari–Nemoto"],
];
const TOP_DOWN_CODES = { chow: ["t-d(A)", "top-down criterion, Chow version"], other: ["t-d(B)", "top-down criterion, Griffiths version"] };
const BOTTOM_UP_CODES = { chow: ["b-u(A)", "bottom-up criterion, Chow version"], other: ["b-u(B)", "bottom-up criterion, Griffiths version"] };
const labelLink = (x, cls = "label") => `<a class="${cls}" href="example.html?id=${encodeURIComponent(x.id)}">${escapeHTML(labelOf(x))}</a>`;
// For an example decided by the top-down criterion (r.topDown): " from " and a link to the curve that covers it.
// Needs data/useful-curves.js and assets/useful-curves.js on the page; otherwise only the criterion is named.
function topDownHTML(r) {
  const c = r.topDown && typeof loadUsefulCurves === "function" && loadUsefulCurves()?.find(x => x.id === r.topDown);
  return c ? ` from ${usefulLink(c)}` : "";
}
// Everything that decides r, as { code, name, title, html, weaker }: the main criterion, then those of r.proofs.
// Quot.8.0.a: a quotient of 8.0.a, whose cycle vanishes. Criteria with no code ("See notes") are left out.
function decidedCodes(r, examples) {
  const find = id => id && examples.find(x => x.id === id);
  const proofs = r.proofs || [], out = [];
  const add = (criterion, from, status) => {
    const weaker = !!status && status !== r.status;
    if (from) { out.push({ code: "Quot.", name: "Quotient of another example", title: `Quotient of ${labelOf(from)}`, html: `Quot.${labelLink(from)}`, weaker }); return; }
    if (/^top-down/i.test(criterion)) {
      const [code, name] = (status || r.status) === "chow" ? TOP_DOWN_CODES.chow : TOP_DOWN_CODES.other;
      const c = r.topDown && typeof loadUsefulCurves === "function" && loadUsefulCurves()?.find(x => x.id === r.topDown);
      out.push({ code, name, title: `${name}${c ? `, from ${labelOf(c)}` : ""}`, html: c ? `<a href="useful-curve.html?id=${encodeURIComponent(c.id)}">${code}</a>` : code, weaker });
      return;
    }
    if (/^bottom-up/i.test(criterion)) {
      const [code, name] = (status || r.status) === "chow" ? BOTTOM_UP_CODES.chow : BOTTOM_UP_CODES.other;
      const d = find(r.bottomUp);
      out.push({ code, name, title: `${name}${d ? `, from ${labelOf(d)}` : ""}`, html: d ? `<a href="example.html?id=${encodeURIComponent(d.id)}">${code}</a>` : code, weaker });
      return;
    }
    const known = CRITERION_CODES.find(([re]) => re.test(criterion || ""));
    if (known) out.push({ code: known[1], name: known[2], title: criterion, html: known[1], weaker });
  };
  // A quotient is decided by the curve above it, unless a proof "via" that curve is listed apart: then its own criterion comes first.
  const above = isQuotient(r) && !proofs.some(p => p.via === r.parent.id) ? find(r.parent.id) : null;
  add(r.criterion, above);
  proofs.forEach(p => add(p.criterion, find(p.via), p.status));
  return out;
}
function decidedShortHTML(r, examples) {
  return decidedCodes(r, examples).map(d => `<span title="${escapeAttr(d.title)}">${d.html}</span>${d.weaker ? `<sup title="a weaker conclusion than the one in the column Torsion in">*</sup>` : ""}`).join(", ")
    || '<span class="muted" title="No criterion recorded: see the page of the example">–</span>';
}
function decidedHTML(r, examples) {
  const p = r.parent && examples.find(x => x.id === r.parent.id);
  const below = r.bottomUp && examples.find(x => x.id === r.bottomUp);   // decided by the bottom-up criterion: the curve that r covers
  if (below) return `<a href="criteria.html#bottom-up">${escapeHTML(r.criterion)}</a> from ${labelLink(below)}`;
  if (!p) return escapeHTML(r.criterion) + topDownHTML(r);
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
    + `<polygon fill="#C42B2B" points="98,30 83.4,32.9 94.4,40.7 78.3,38.3 83.9,49.8 68.9,42.5 68.4,55.9 56.6,44.7 50,58 43.4,44.7 31.6,55.9 31.1,42.5 16.1,49.8 21.7,38.3 5.6,40.7 16.6,32.9 2,30 16.6,27.1 5.6,19.3 21.7,21.7 16.1,10.2 31.1,17.5 31.6,4.1 43.4,15.3 50,2 56.6,15.3 68.4,4.1 68.9,17.5 83.9,10.2 78.3,21.7 94.4,19.3 83.4,27.1"/>`
    + `<text x="50" y="37" text-anchor="middle" font-size="20" font-weight="700" fill="#FFFFFF" style="font-family: Arial, Helvetica, sans-serif;">NEW</text></svg>`;
}
