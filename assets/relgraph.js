// Graph of the relations between examples (quotients and family memberships), drawn in an SVG.
// Nodes can be dragged inside the drawing area; a click on a node opens its page.
// Edges point from an example to the one it is related to: A ⇢ B (dashed) = A is a quotient of B,
// A → B (solid) = A is a member of the family B. A membership implied by a chain of memberships is not drawn.

function relationEdges(rows) {
  const ids = new Set(rows.map(r => r.id));
  const kindOf = rel => /^quotient/i.test(rel.relation || "") ? "quotient" : /^member/i.test(rel.relation || "") ? "member" : "other";
  const edges = [];
  rows.forEach(r => [r.parent, ...(r.relations || [])].filter(Boolean).forEach(rel => {
    if (!ids.has(rel.id) || rel.id === r.id) return;
    const kind = kindOf(rel);
    if (!edges.some(e => e.from === r.id && e.to === rel.id && e.kind === kind))
      edges.push({ from: r.id, to: rel.id, kind, label: rel.relation || "" });
  }));
  // transitive reduction of the memberships
  const up = id => edges.filter(e => e.kind === "member" && e.from === id).map(e => e.to);
  const reach = (id, seen = new Set()) => { up(id).forEach(t => { if (!seen.has(t)) { seen.add(t); reach(t, seen); } }); return seen; };
  return edges.filter(e => e.kind !== "member" || !up(e.from).some(m => m !== e.to && reach(m).has(e.to)));
}

function renderRelationGraph(box, rows) {
  const edges = relationEdges(rows);
  const used = new Set(edges.flatMap(e => [e.from, e.to]));
  const nodes = rows.filter(r => used.has(r.id)).map((r, i, arr) => {
    const a = 2 * Math.PI * i / arr.length;
    return { r, id: r.id, label: labelOf(r), x: 0, y: 0, vx: 0, vy: 0, fixed: false };
  });
  const byId = new Map(nodes.map(n => [n.id, n]));
  const links = edges.map(e => ({ ...e, s: byId.get(e.from), t: byId.get(e.to) }));
  if (!nodes.length) { box.innerHTML = '<p class="muted">No relations between the examples shown.</p>'; return; }

  const NS = "http://www.w3.org/2000/svg";
  box.innerHTML = `
    <div class="relgraph-bar">
      <span class="relgraph-key"><svg width="34" height="10"><line x1="1" y1="5" x2="33" y2="5" class="rg-edge rg-quotient"/></svg> A ⇢ B: A is a quotient of B</span>
      <span class="relgraph-key"><svg width="34" height="10"><line x1="1" y1="5" x2="33" y2="5" class="rg-edge rg-member"/></svg> A → B: A is a member of the family B</span>
      <span class="relgraph-key"><svg width="14" height="14"><rect x="2" y="2" width="10" height="10" rx="2" class="rg-key-family"/></svg> family <svg width="14" height="14"><circle cx="7" cy="7" r="5" class="rg-key-curve"/></svg> curve</span>
      <span class="muted">Drag a node to move it; click a node to open it.</span>
      <button type="button" class="chip relgraph-reset">Reset layout</button>
    </div>
    <svg class="relgraph-svg" role="img" aria-label="Graph of the relations between the examples">
      <defs>
        <marker id="rg-arrow-member" viewBox="0 0 10 10" refX="10" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" class="rg-head rg-member"/></marker>
        <marker id="rg-arrow-quotient" viewBox="0 0 10 10" refX="10" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" class="rg-head rg-quotient"/></marker>
        <marker id="rg-arrow-other" viewBox="0 0 10 10" refX="10" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" class="rg-head rg-other"/></marker>
      </defs>
      <g class="rg-links"></g><g class="rg-nodes"></g>
    </svg>`;
  const svg = box.querySelector("svg.relgraph-svg");
  const gl = svg.querySelector(".rg-links"), gn = svg.querySelector(".rg-nodes");

  links.forEach(l => {
    l.el = document.createElementNS(NS, "line");
    l.el.setAttribute("class", `rg-edge rg-${l.kind}`);
    l.el.setAttribute("marker-end", `url(#rg-arrow-${l.kind})`);
    const t = document.createElementNS(NS, "title");
    t.textContent = `${l.s.label} ${l.kind === "quotient" ? "is a quotient of" : l.kind === "member" ? "is a member of" : (l.label || "is related to")} ${l.t.label}`;
    l.el.appendChild(t);
    gl.appendChild(l.el);
  });
  nodes.forEach(n => {
    const g = document.createElementNS(NS, "g");
    g.setAttribute("class", `rg-node${n.r.type === "family" ? " rg-family" : ""}`);
    g.setAttribute("tabindex", "0");
    const shape = document.createElementNS(NS, n.r.type === "family" ? "rect" : "circle");
    if (n.r.type === "family") { shape.setAttribute("x", -9); shape.setAttribute("y", -9); shape.setAttribute("width", 18); shape.setAttribute("height", 18); shape.setAttribute("rx", 4); }
    else shape.setAttribute("r", 8);
    const text = document.createElementNS(NS, "text");
    text.setAttribute("y", -14); text.setAttribute("text-anchor", "middle");
    text.textContent = n.label;
    const title = document.createElementNS(NS, "title");
    title.textContent = `${n.label}: ${plainText(n.r.name)}${n.r.type === "family" ? " (family)" : ""}`;
    g.append(shape, text, title);
    gn.appendChild(g);
    n.el = g;
  });

  // ---- force layout, in the pixel coordinates of the drawing area; nodes are kept inside it
  let W = 800, H = 300;
  const MX = 46, MT = 26, MB = 14;                  // margins: room for the labels above the nodes
  const clamp = n => { n.x = Math.max(MX, Math.min(W - MX, n.x)); n.y = Math.max(MT, Math.min(H - MB, n.y)); };
  let alpha = 1;
  function tick() {
    const k = 70;                                   // ideal edge length
    for (let i = 0; i < nodes.length; i++) for (let j = i + 1; j < nodes.length; j++) {
      const a = nodes[i], b = nodes[j];
      let dx = b.x - a.x, dy = b.y - a.y, d2 = dx * dx + dy * dy || 0.01;
      const f = 4000 / d2 * alpha, d = Math.sqrt(d2);
      dx /= d; dy /= d;
      a.vx -= dx * f; a.vy -= dy * f; b.vx += dx * f; b.vy += dy * f;
    }
    links.forEach(l => {
      let dx = l.t.x - l.s.x, dy = l.t.y - l.s.y; const d = Math.hypot(dx, dy) || 0.01;
      const f = (d - k) * 0.04 * alpha;
      dx /= d; dy /= d;
      l.s.vx += dx * f; l.s.vy += dy * f; l.t.vx -= dx * f; l.t.vy -= dy * f;
    });
    nodes.forEach(n => {
      n.vx -= (n.x - W / 2) * 0.003 * alpha; n.vy -= (n.y - H / 2) * 0.006 * alpha;   // weak pull to the centre
      if (n.fixed) { n.vx = n.vy = 0; return; }
      n.vx *= 0.6; n.vy *= 0.6;
      n.x += Math.max(-30, Math.min(30, n.vx)); n.y += Math.max(-30, Math.min(30, n.vy));
      clamp(n);
    });
    alpha = Math.max(alpha * 0.985, 0.002);
  }
  function draw() {
    links.forEach(l => {
      // stop the line at the border of the target node, so that the arrow head is visible
      const dx = l.t.x - l.s.x, dy = l.t.y - l.s.y, d = Math.hypot(dx, dy) || 1, cut = 12;
      l.el.setAttribute("x1", l.s.x + dx / d * cut); l.el.setAttribute("y1", l.s.y + dy / d * cut);
      l.el.setAttribute("x2", l.t.x - dx / d * cut); l.el.setAttribute("y2", l.t.y - dy / d * cut);
    });
    nodes.forEach(n => n.el.setAttribute("transform", `translate(${n.x},${n.y})`));
  }
  let running = false;
  function run() {
    if (running) return;
    running = true;
    const step = () => {
      for (let i = 0; i < 3; i++) tick();
      draw();
      if (alpha > 0.01 || drag) requestAnimationFrame(step); else running = false;
    };
    requestAnimationFrame(step);
  }

  // ---- size of the drawing area; on a resize the nodes are moved proportionally
  function fit() {
    const w = svg.clientWidth || W, h = svg.clientHeight || H;
    if (w === W && h === H) return;
    nodes.forEach(n => { n.x = MX + (n.x - MX) * (w - 2 * MX) / Math.max(1, W - 2 * MX); n.y = MT + (n.y - MT) * (h - MT - MB) / Math.max(1, H - MT - MB); });
    W = w; H = h; nodes.forEach(clamp); draw();
  }
  const toLocal = (cx, cy) => { const b = svg.getBoundingClientRect(); return { x: cx - b.left, y: cy - b.top }; };

  let drag = null, moved = false;
  svg.addEventListener("pointerdown", e => {
    const g = e.target.closest(".rg-node");
    const node = g && nodes.find(n => n.el === g);
    if (!node) return;
    svg.setPointerCapture(e.pointerId);
    moved = false; drag = { node }; node.fixed = true; alpha = Math.max(alpha, 0.3); run();
  });
  svg.addEventListener("pointermove", e => {
    if (!drag) return;
    moved = true;
    const p = toLocal(e.clientX, e.clientY); drag.node.x = p.x; drag.node.y = p.y; clamp(drag.node);
    alpha = Math.max(alpha, 0.15); draw();
  });
  const end = () => {
    if (!drag) return;
    drag.node.fixed = false;
    if (!moved) location.href = `example.html?id=${encodeURIComponent(drag.node.id)}`;
    drag = null;
  };
  svg.addEventListener("pointerup", end);
  svg.addEventListener("pointercancel", end);
  svg.addEventListener("keydown", e => {
    const g = e.target.closest?.(".rg-node");
    if (g && (e.key === "Enter" || e.key === " ")) { const n = nodes.find(n => n.el === g); if (n) location.href = `example.html?id=${encodeURIComponent(n.id)}`; }
  });

  function layout() {
    W = svg.clientWidth || W; H = svg.clientHeight || H;
    nodes.forEach((n, i) => { const a = 2 * Math.PI * i / nodes.length; n.x = W / 2 + (W / 2 - MX) * Math.cos(a); n.y = H / 2 + (H / 2 - MT) * Math.sin(a); n.vx = n.vy = 0; });
    alpha = 1;
    for (let i = 0; i < 400; i++) tick();
    draw();
  }
  box.querySelector(".relgraph-reset").addEventListener("click", layout);
  layout();
  if (window.ResizeObserver) new ResizeObserver(fit).observe(svg);
  return { refit: fit };
}
