// Relations between examples (quotients and family memberships), shown in the catalogue as views beside the table
// (assets/catalogue.js). There are three views of the same relations (RELATION_VIEWS, at the end of this file):
//   Graph            one drawing per group of related examples; the nodes can be dragged
//   Nested families  a family is a box containing its members; the quotients are arrows, the limits dashed arrows
//   List             the same relations written out, with the names of the examples
// A blue arrow points from a curve (or family) to its quotient, a green one from a curve to the family it is a member of.
// An orange dashed arrow with an open head points from a family to a limit of its members (the field "limits" of the data):
// a curve, or a family, that is in the closure of the family without belonging to it.
// In the program the first two are { from, to } as in the data, "from is a quotient of to" and "from is a member of to"; only
// the head of the arrow is at the other end for a quotient (HEAD_AT_START).
// A membership implied by a chain of memberships is not drawn, nor a quotient implied by a chain of quotients. The examples without relations are shown apart.
// The layouts are computed from data/examples.js: nothing has to be placed by hand when an example is added.

// ---------------------------------------------------------------------------
// The relations
// ---------------------------------------------------------------------------
function relationEdges(rows) {
  const byId = new Map(rows.map(r => [r.id, r]));
  const kindOf = rel => /^quotient/i.test(rel.relation || "") ? "quotient" : /^member/i.test(rel.relation || "") ? "member" : "other";
  const edges = [];
  rows.forEach(r => [r.parent, ...(r.relations || [])].filter(Boolean).forEach(rel => {
    if (!byId.has(rel.id) || rel.id === r.id) return;
    const kind = kindOf(rel);
    let from = r.id, to = rel.id;
    // A quotient never has the larger genus. An étale cover recorded as "Quotient of" the curve below it
    // is therefore drawn the right way round.
    if (kind === "quotient" && Number(r.genus) > Number(byId.get(rel.id).genus)) [from, to] = [to, from];
    if (!edges.some(e => e.from === from && e.to === to && e.kind === kind)) edges.push({ from, to, kind, label: rel.relation || "" });
  }));
  rows.forEach(r => (r.limits || []).forEach(l => { if (byId.has(l.id)) edges.push({ from: r.id, to: l.id, kind: "limit", label: "Limit" }); }));
  return withoutImplied(edges, "member");
}
// Leaves out the edges of one kind that follow from a chain of edges of that kind.
function withoutImplied(edges, kind) {
  const up = id => edges.filter(e => e.kind === kind && e.from === id).map(e => e.to);
  const reach = (id, seen = new Set()) => { up(id).forEach(t => { if (!seen.has(t)) { seen.add(t); reach(t, seen); } }); return seen; };
  return edges.filter(e => e.kind !== kind || !up(e.from).some(m => m !== e.to && reach(m).has(e.to)));
}

// ---------------------------------------------------------------------------
// Small tools
// ---------------------------------------------------------------------------
// Random numbers with a fixed seed: the layouts try many arrangements, and must give the same one at each visit.
function seededRandom(seed) {
  return () => {
    seed = (seed + 0x6D2B79F5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function shuffled(list, random) {
  const a = list.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
function svgEl(name, attrs = {}, parent) {
  const el = document.createElementNS("http://www.w3.org/2000/svg", name);
  Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
  if (parent) parent.appendChild(el);
  return el;
}
const examplePage = id => `example.html?id=${encodeURIComponent(id)}`;

// ---------------------------------------------------------------------------
// Layout in rows (used by "Nested families").
//   rows    arrays of items { w }, from top to bottom; the order inside a row is chosen here
//   links   { a, b, ao, bo }: two items, and where the link is attached (offset from the centre of the item)
// Sets item.x (centre) and link.chain, the points [item, offset] the link goes through: a link that crosses
// other rows gets a place of its own in each of them, so that it does not run over their items.
// Many orders are tried, and the one with the fewest crossings (then the shortest links) is kept.
// Returns the number of crossings.
// ---------------------------------------------------------------------------
function layoutRows(rows, links, { left, right, gap, random, tries }) {
  rows = rows.map((row, i) => row.map(it => { it.row = i; return it; }));
  const segs = rows.map(() => []);                       // segs[i]: pieces of links between the rows i and i+1
  links.forEach(l => {
    const down = l.a.row <= l.b.row;
    const [u, uo, v, vo] = down ? [l.a, l.ao, l.b, l.bo] : [l.b, l.bo, l.a, l.ao];
    const chain = [[u, uo]];
    for (let i = u.row + 1; i < v.row; i++) { const d = { w: 6, pass: true, row: i }; rows[i].push(d); chain.push([d, 0]); }
    chain.push([v, vo]);
    if (u.row !== v.row) for (let i = 1; i < chain.length; i++) {
      const [p, po] = chain[i - 1], [q, qo] = chain[i];
      segs[p.row].push({ p, po, q, qo, weight: p.pass && q.pass ? 6 : p.pass || q.pass ? 2 : 1 });
    }
    l.chain = down ? chain : chain.reverse();
  });
  rows.flat().forEach(it => { it.above = it.row ? segs[it.row - 1].filter(s => s.q === it) : []; it.below = segs[it.row].filter(s => s.p === it); });
  const long = links.map(l => l.chain.map(c => c[0]).filter(it => it.pass)).filter(c => c.length);
  const mid = (left + right) / 2;
  const sep = (a, b) => (a.w + b.w) / 2 + (a.pass && b.pass ? 8 : a.pass || b.pass ? 12 : gap);
  const pack = row => {
    let x = 0;
    row.forEach((it, i) => { if (i) x += sep(row[i - 1], it); it.x = x; });
    row.forEach(it => { it.x += mid - x / 2; });
  };
  const most = Math.max(...segs.map(s => s.length)), from = new Float64Array(most), to = new Float64Array(most);
  const crossed = s => {                                 // crossings between two consecutive rows
    let n = 0;
    s.forEach((e, i) => { from[i] = e.p.x + e.po; to[i] = e.q.x + e.qo; });
    for (let i = 1; i < s.length; i++) for (let j = 0; j < i; j++) if ((from[i] - from[j]) * (to[i] - to[j]) < 0) n++;
    return n;
  };
  const crossings = () => segs.reduce((n, s) => n + crossed(s), 0);
  const crossingsAt = i => (i ? crossed(segs[i - 1]) : 0) + crossed(segs[i]);   // on the two sides of one row
  // where an item would like to be, judging from its links to the row above and/or the row below
  const wish = (it, above, below) => {
    let sum = 0, total = 0;
    if (above) it.above.forEach(s => { sum += s.weight * (s.p.x + s.po - s.qo); total += s.weight; });
    if (below) it.below.forEach(s => { sum += s.weight * (s.q.x + s.qo - s.po); total += s.weight; });
    // an item without links stays beside those it is a limit of, or that are its limits
    if (!total && it.mates?.length) return { x: it.mates.reduce((s, m) => s + m.x, 0) / it.mates.length + 1, weight: 0.05 };
    return total ? { x: sum / total, weight: total } : { x: it.x, weight: 0.05 };
  };
  // the positions closest to the wishes (weighted least squares) that keep the order and the distances
  const settle = row => {
    let c = 0;
    const blocks = [];
    const shift = row.map((it, i) => (c += i ? sep(row[i - 1], it) : 0));
    row.map(it => wish(it, true, true)).forEach((w, i) => {
      blocks.push({ x: w.x - shift[i], weight: w.weight, n: 1 });
      while (blocks.length > 1 && blocks[blocks.length - 2].x > blocks[blocks.length - 1].x) {
        const b = blocks.pop(), a = blocks[blocks.length - 1], weight = a.weight + b.weight;
        a.x = (a.x * a.weight + b.x * b.weight) / weight; a.weight = weight; a.n += b.n;
      }
    });
    if (!row.length) return;
    const lo = left + row[0].w / 2, hi = Math.max(lo, right - row[row.length - 1].w / 2 - c);
    let i = 0;
    blocks.forEach(b => { for (let k = 0; k < b.n; k++, i++) row[i].x = Math.max(lo, Math.min(hi, b.x)) + shift[i]; });
  };
  const sweep = down => {
    for (let k = 1; k < rows.length; k++) {
      const row = rows[down ? k : rows.length - 1 - k];
      row.forEach(it => { it.want = wish(it, down, !down).x; });
      row.sort((a, b) => a.want - b.want);
      pack(row);
    }
  };
  let best = null;
  const relax = times => { for (let i = 0; i < times; i++) (i % 2 ? rows.slice().reverse() : rows).forEach(settle); };
  for (let t = 0; t < tries; t++) {
    rows = rows.map(row => shuffled(row, random));
    rows.forEach(pack);
    let order = null;
    for (let i = 0; i < 12; i++) {
      sweep(i % 2 === 0);
      const n = crossings();
      if (!order || n < order.n) order = { n, rows: rows.map(row => row.slice()) };
    }
    rows = order.rows; rows.forEach(pack);
    // two long lines that cross exchange their places in all the rows they both go through
    for (let i = 0, n = crossings(); i < long.length && n; i++) for (let j = 0; j < i; j++) {
      const pairs = long[i].flatMap(a => long[j].filter(b => b.row === a.row).map(b => [a, b]));
      const swap = () => pairs.forEach(([a, b]) => { const row = rows[a.row], x = row.indexOf(a), y = row.indexOf(b); row[x] = b; row[y] = a; pack(row); });
      if (!pairs.length) continue;
      swap();
      const m = crossings();
      if (m < n) n = m; else swap();
    }
    // exchange neighbours as long as this removes crossings
    for (let changed = true; changed;) {
      changed = false;
      rows.forEach((row, k) => { for (let i = 1, n = crossingsAt(k); i < row.length && n; i++) {
        const swap = () => { [row[i - 1], row[i]] = [row[i], row[i - 1]]; pack(row); };
        swap();
        const m = crossingsAt(k);
        if (m < n) { n = m; changed = true; } else swap();
      } });
    }
    const n = crossings();
    if (best && n > best.n) continue;
    // an item without links crosses nothing: it goes beside the first item it is a limit of, or that is its limit
    rows.forEach(row => row.filter(it => it.mates?.length && !it.above.length && !it.below.length).forEach(it => {
      row.splice(row.indexOf(it), 1);
      row.splice(row.indexOf(it.mates[0]) + 1, 0, it);
      pack(row);
    }));
    relax(60);
    const length = segs.flat().reduce((s, e) => s + Math.abs(e.p.x + e.po - e.q.x - e.qo), 0);
    if (!best || n < best.n || length < best.length) best = { n, length, order: rows, at: rows.map(row => row.map(it => [it, it.x])) };
  }
  best.at.flat().forEach(([it, x]) => { it.x = x; });
  rows = best.order; relax(500);
  return best.n;
}
// Several arrows ending on the same side of a node are spread out along it.
function spreadEnds(links, xOf) {
  const ends = new Map();
  links.forEach(l => [["a", l.a, l.b], ["b", l.b, l.a]].forEach(([end, node, other]) => {
    const key = `${l[end + "Id"]}|${Math.sign(other.row - node.row)}`;
    if (!ends.has(key)) ends.set(key, []);
    ends.get(key).push({ l, end });
  }));
  ends.forEach(list => {
    if (list.length < 2) return;
    const next = ({ l, end }) => { const c = end === "a" ? l.chain[1] : l.chain[l.chain.length - 2]; return xOf(c); };
    list.sort((p, q) => next(p) - next(q));
    const step = Math.min(14, 34 / (list.length - 1));
    list.forEach(({ l, end }, i) => { l[end + "Shift"] = (i - (list.length - 1) / 2) * step; });
  });
}
// Removes the bends that are not needed. The order in every row is kept; inside the free space it has there, a line
// runs straight for as many rows as possible, and a box moves sideways when this makes its lines straighter.
// Returns a cost: the bends that are left, then the length of the sideways pieces.
//   lines   { a, ao, as, b, bo, bs, passes }: the two boxes, where the line is attached (offset from the centre of the
//           box, and how far it may slide from there), and the items that stand for the line in the rows between them
// Sets the x of the passes, and from and to, those of the two ends.
function straighten(lines, rows, left, right) {
  const lanes = rows.map((row, i) => [...row, ...lines.flatMap(l => l.passes.filter(p => p.row === i))].sort((a, b) => a.x - b.x));
  lanes.forEach(lane => lane.forEach((it, i) => { it.at = i; }));
  const half = it => (it.pass ? 0 : it.w / 2), apart = (a, b) => half(a) + half(b) + (a.pass && b.pass ? 12 : a.pass || b.pass ? 14 : 10);
  const space = it => {
    const lane = lanes[it.row], a = lane[it.at - 1], b = lane[it.at + 1];
    const lo = a ? a.x + apart(a, it) : left + half(it), hi = b ? b.x - apart(it, b) : right - half(it);
    return lo <= hi ? [lo, hi] : [it.x, it.x];
  };
  const route = () => {                                  // for the present places of the boxes; returns a cost
    lanes.forEach(lane => {                              // first put the lines back between the boxes
      lane.forEach((it, i) => { if (it.pass) it.x = Math.max(it.x, i ? lane[i - 1].x + apart(lane[i - 1], it) : left); });
      for (let i = lane.length - 1; i >= 0; i--) if (lane[i].pass) lane[i].x = Math.min(lane[i].x, i < lane.length - 1 ? lane[i + 1].x - apart(lane[i], lane[i + 1]) : right);
    });
    for (let round = 0; round < 3; round++) lines.forEach(l => {
      const from = l.a.x + l.ao, to = l.b.x + l.bo, runs = [];
      [[from - l.as, from + l.as], ...l.passes.map(space), [to - l.bs, to + l.bs]].forEach(([lo, hi], i) => {
        const run = runs[runs.length - 1];
        if (run && Math.max(run.lo, lo) <= Math.min(run.hi, hi) + 0.01) { run.lo = Math.max(run.lo, lo); run.hi = Math.min(run.hi, hi); run.items.push(i); }
        else runs.push({ lo, hi, items: [i] });
      });
      let x = from;
      runs.forEach((run, k) => {
        const aim = k === 0 ? from : k === runs.length - 1 ? to : (x + to) / 2;
        x = Math.max(run.lo, Math.min(run.hi, aim));
        run.items.forEach(i => { if (l.passes[i - 1]) l.passes[i - 1].x = x; });
        if (k === 0) l.from = x;
        l.to = x;
      });
    });
    return lines.reduce((sum, l) => {
      let x = l.from;
      return [...l.passes.map(p => p.x), l.to].reduce((c, q) => { const d = Math.abs(q - x); x = q; return c + d + (d > 0.5 ? 150 : 0); }, sum);
    }, 0);
  };
  const reach = box => {                                 // how far a box can move, leaving room for the lines beside it
    const lane = lanes[box.row], side = step => {
      let d = 0, i = box.at;
      while (lane[i + step]) { d += apart(lane[i], lane[i + step]); i += step; if (!lane[i].pass) return lane[i].x - step * d; }
      return step < 0 ? left + d + half(lane[i]) : right - d - half(lane[i]);
    };
    return [side(-1), side(1)];
  };
  let cost = route();
  const attempt = moves => {                             // moves: [box, x]; kept only when the lines get better
    const old = moves.map(([box]) => box.x), before = lines.map(l => [l.from, l.to, l.passes.map(p => p.x)]);
    moves.forEach(([box, x]) => { const [lo, hi] = reach(box); if (lo <= hi) box.x = Math.max(lo, Math.min(hi, x)); });
    if (moves.every(([box], i) => Math.abs(box.x - old[i]) < 0.5)) return false;
    const c = route();
    if (c < cost - 1) { cost = c; return true; }
    moves.forEach(([box], i) => { box.x = old[i]; });
    lines.forEach((l, i) => { [l.from, l.to] = before[i]; l.passes.forEach((p, k) => { p.x = before[i][2][k]; }); });
    return false;
  };
  for (let round = 0, better = true; better && round < 4; round++) {
    better = false;
    lines.forEach(l => {
      const from = l.a.x + l.ao, to = l.b.x + l.bo;
      if ([...l.passes.map(p => p.x), l.to].every(x => Math.abs(x - l.from) < 0.5)) return;
      // one end moves under the other, or both to a place where the line passes
      if (attempt([[l.a, to - l.ao]]) || attempt([[l.b, from - l.bo]])) { better = true; return; }
      const places = new Set(l.passes.flatMap(p => [p.x, ...space(p)]).map(Math.round));
      for (const x of places) if (attempt([[l.a, x - l.ao], [l.b, x - l.bo]]) || attempt([[l.a, x - l.ao]]) || attempt([[l.b, x - l.bo]])) { better = true; return; }
    });
  }
  return cost;
}
// Between two rows, every sideways piece of a line gets a height of its own (a track), so that lines side by side
// keep their distance and do not cross when they need not. pieces: { x0 (below), x1 (above) }; sets piece.track,
// counted from below, and returns the number of tracks.
function assignTracks(pieces) {
  const span = p => [Math.min(p.x0, p.x1) - 8, Math.max(p.x0, p.x1) + 8];
  const meet = (p, q) => span(p)[0] < span(q)[1] && span(q)[0] < span(p)[1];
  // a line going right (upwards) turns after the lines at its right, a line going left after those at its left
  const right = pieces.filter(p => p.x1 > p.x0).sort((p, q) => q.x0 - p.x0), left = pieces.filter(p => p.x1 <= p.x0).sort((p, q) => p.x0 - q.x0);
  const done = [];
  [...right, ...left].forEach(p => { p.track = 0; while (done.some(q => q.track >= p.track && meet(p, q))) p.track++; done.push(p); });
  return Math.max(0, ...pieces.map(p => p.track + 1));
}

// ---------------------------------------------------------------------------
// Pieces of the drawings
// ---------------------------------------------------------------------------
const RG_H = 24;                                         // height of a node
const nodeWidth = (n, extra = 0) => Math.max(52, n.label.length * 7.3 + 16) + extra;

function newDrawing(stage, w, h, title, arrow = 9) {
  stage.innerHTML = "";
  const svg = svgEl("svg", { class: "relgraph-svg", width: w, height: h, viewBox: `0 0 ${w} ${h}`, role: "group", "aria-label": title }, stage);
  const defs = svgEl("defs", {}, svg);
  ["member", "quotient", "other"].forEach(k => {
    const m = svgEl("marker", { id: `rg-arrow-${k}`, viewBox: "0 0 10 10", refX: 7, refY: 5, markerWidth: arrow, markerHeight: arrow, markerUnits: "userSpaceOnUse", orient: "auto-start-reverse" }, defs);
    svgEl("path", { d: "M0,1 L10,5 L0,9 z", class: `rg-head rg-${k}` }, m);
  });
  const open = svgEl("marker", { id: "rg-arrow-limit", viewBox: "0 0 12 12", refX: 10, refY: 6, markerWidth: arrow + 1, markerHeight: arrow + 1, markerUnits: "userSpaceOnUse", orient: "auto" }, defs);
  svgEl("path", { d: "M2,1.5 L10.5,6 L2,10.5", class: "rg-open rg-limit" }, open);
  const layer = name => svgEl("g", { class: name }, svg);
  return { svg, back: layer("rg-back"), boxes: layer("rg-boxes"), links: layer("rg-links"), nodes: layer("rg-nodes") };
}
const HEAD_AT_START = e => e.kind === "quotient";
const drawEdge = (parent, e, d = "") => svgEl("path", { d, class: `rg-edge rg-${e.kind}`, [HEAD_AT_START(e) ? "marker-start" : "marker-end"]: `url(#rg-arrow-${e.kind})`, "data-from": e.from, "data-to": e.to }, parent);
// A node is a link to the page of the example: a rounded pill for a curve, a filled rectangle for a family.
function drawNode(parent, n, w) {
  const a = svgEl("a", { href: examplePage(n.id), class: `rg-node st-${n.r.status}${n.family ? " rg-family" : ""}`, "data-id": n.id, "aria-label": `${n.label}: ${plainText(n.r.name)}`, draggable: "false" }, parent);
  svgEl("rect", { x: -w / 2, y: -RG_H / 2, width: w, height: RG_H, rx: n.family ? 5 : RG_H / 2 }, a);
  svgEl("text", { y: 4, "text-anchor": "middle" }, a).textContent = n.label;
  return a;
}
const placeAt = (el, x, y) => el.setAttribute("transform", `translate(${x.toFixed(1)},${y.toFixed(1)})`);
const range = (list, f) => [Math.min(...list.map(f)), Math.max(...list.map(f))];

// ---------------------------------------------------------------------------
// View 1: Graph. Each group of related examples is laid out on its own (springs, many starting positions,
// the arrangement with the fewest crossings is kept), then the groups are packed into the width available.
// ---------------------------------------------------------------------------
function layoutGroup(nodes, links, random) {
  const n = nodes.length, at = new Map(nodes.map((v, i) => [v.id, i]));
  const es = links.map(l => l.kind === "limit" ? [at.get(l.to), at.get(l.from)] : [at.get(l.from), at.get(l.to)]);   // a family is above its limits, as above its members
  const FLAT = 0.62;                                     // nodes are wider than high: horizontal distances count less
  let best = null;
  for (let t = 0; t < (n < 3 ? 1 : 60); t++) {
    const p = nodes.map(() => [(random() - 0.5) * 60 * n, (random() - 0.5) * 40 * n]);
    for (let it = 0; it < 320; it++) {
      const heat = 1 - it / 320, f = p.map(() => [0, 0]);
      for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) {
        const dx = (p[j][0] - p[i][0]) * FLAT || 0.1, dy = p[j][1] - p[i][1] || 0.1, d = Math.hypot(dx, dy), k = 2300 / (d * d) / d;
        f[i][0] -= dx * k; f[i][1] -= dy * k; f[j][0] += dx * k; f[j][1] += dy * k;
      }
      es.forEach(([a, b]) => {
        const dx = (p[b][0] - p[a][0]) * FLAT, dy = p[b][1] - p[a][1], d = Math.hypot(dx, dy) || 0.1, k = (d - 62) * 0.14 / d;
        const lift = 1.6;                                // curves preferably above their quotients, families above their members
        f[a][0] += dx * k; f[a][1] += dy * k + lift; f[b][0] -= dx * k; f[b][1] -= dy * k + lift;
      });
      p.forEach((q, i) => { const m = Math.hypot(...f[i]) || 1, s = Math.min(m, 2 + 28 * heat) / m; q[0] += f[i][0] * s; q[1] += f[i][1] * s; });
    }
    let cost = 0;
    const side = (a, b, c) => Math.sign((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]));
    es.forEach(([a, b], i) => {
      es.slice(i + 1).forEach(([c, d]) => {
        if (new Set([a, b, c, d]).size === 4 && side(p[a], p[b], p[c]) !== side(p[a], p[b], p[d]) && side(p[c], p[d], p[a]) !== side(p[c], p[d], p[b])) cost += 1000;
      });
      p.forEach((q, k) => {                              // a line running over a third node
        if (k === a || k === b) return;
        const ux = p[b][0] - p[a][0], uy = p[b][1] - p[a][1], s = Math.max(0, Math.min(1, ((q[0] - p[a][0]) * ux + (q[1] - p[a][1]) * uy) / (ux * ux + uy * uy)));
        if (Math.abs(p[a][0] + s * ux - q[0]) < 36 && Math.abs(p[a][1] + s * uy - q[1]) < 20) cost += 600;
      });
      cost += Math.hypot(p[b][0] - p[a][0], p[b][1] - p[a][1]) + (p[b][1] > p[a][1] - 10 ? 60 : 0);
    });
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++)
      if (Math.abs(p[i][0] - p[j][0]) < 62 && Math.abs(p[i][1] - p[j][1]) < 34) cost += 800;
    const [x0, x1] = range(p, q => q[0]), [y0, y1] = range(p, q => q[1]);
    cost += (y1 - y0) * 0.8;
    if (!best || cost < best.cost) best = { cost, p: p.map(q => [q[0] - x0, q[1] - y0]), w: x1 - x0, h: y1 - y0 };
  }
  return { nodes, p: best.p, w: best.w + 60, h: best.h + RG_H };
}
function drawGraphView(stage, model, width) {
  const { nodes, cache } = model, edges = withoutImplied(model.edges, "quotient");   // a quotient of a quotient gets no arrow of its own
  if (!cache.groups) {
    const left = new Set(nodes.filter(n => !n.alone)), random = seededRandom(7);
    cache.groups = [];
    while (left.size) {
      const group = [left.values().next().value];
      left.delete(group[0]);
      for (const v of group) edges.forEach(e => {
        const other = e.from === v.id ? e.to : e.to === v.id ? e.from : null;
        const w = other && [...left].find(x => x.id === other);
        if (w) { left.delete(w); group.push(w); }
      });
      cache.groups.push(layoutGroup(group, edges.filter(e => group.some(v => v.id === e.from)), random));
    }
    cache.groups.sort((a, b) => b.w * b.h - a.w * a.h);
  }
  // packing: the largest group first, each at the free place that keeps the drawing lowest
  const M = 22, G = 34, W = Math.max(width, ...cache.groups.map(g => g.w + 2 * M));
  const placed = [];
  cache.groups.forEach(g => {
    let best = null;
    const ys = [M, ...placed.map(q => q.y + q.h + G)];
    for (let x = M; x + g.w <= W - M + 0.5; x += 6) ys.forEach(y => {
      if (placed.some(q => x < q.x + q.w + G && q.x < x + g.w + G && y < q.y + q.h + G && q.y < y + g.h + G)) return;
      const bottom = Math.max(y + g.h, ...placed.map(q => q.y + q.h));
      const cost = bottom * 1000 + y * 3 + x;
      if (!best || cost < best.cost) best = { cost, x, y };
    });
    placed.push({ g, x: best.x, y: best.y, w: g.w, h: g.h });
  });
  let H = Math.max(...placed.map(q => q.y + q.h)) + M;
  const spare = (W - M - Math.max(...placed.map(q => q.x + q.w))) / 2;
  // a group with nothing below it is centred in the free height
  placed.forEach(q => {
    const below = placed.filter(o => o !== q && o.y > q.y && o.x < q.x + q.w + G && q.x < o.x + o.w + G).map(o => o.y - G);
    q.free = Math.min(H - M, ...below) - q.y - q.h;
  });
  placed.forEach(q => { if (!placed.some(o => o !== q && o.y + o.h <= q.y && o.x < q.x + q.w + G && q.x < o.x + o.w + G)) q.y += q.free / 2; });

  // the examples without relations: in lines at the bottom
  const alone = nodes.filter(n => n.alone), ruleY = H, pos = new Map();
  if (alone.length) {
    let x = 150, y = H + 32;
    alone.forEach(n => {
      const w = nodeWidth(n);
      if (x + w > W - M) { x = 150; y += RG_H + 12; }
      pos.set(n.id, { n, x: x + w / 2, y, w });
      x += w + 16;
    });
    H = y + RG_H / 2 + 20;
  }
  const d = newDrawing(stage, W, H, "Graph of the relations between the examples");
  if (alone.length) {
    svgEl("line", { class: "rg-rule", x1: 16, x2: W - 16, y1: ruleY, y2: ruleY }, d.back);
    svgEl("text", { class: "rg-note", x: 22, y: ruleY + 36 }, d.back).textContent = "Without relations";
  }
  placed.forEach(q => q.g.nodes.forEach((n, i) => pos.set(n.id, { n, x: q.x + spare + 30 + q.g.p[i][0], y: q.y + RG_H / 2 + q.g.p[i][1], w: nodeWidth(n) })));
  const lines = edges.map(e => ({ e, el: drawEdge(d.links, e) }));
  pos.forEach(v => { v.el = drawNode(d.nodes, v.n, v.w); });
  const draw = () => {
    // a line is cut at the border of the two nodes, so that the arrow head is visible
    const border = (v, dx, dy, extra) => Math.min((v.w / 2 + extra) / Math.abs(dx || 1e-6), (RG_H / 2 + extra) / Math.abs(dy || 1e-6));
    lines.forEach(({ e, el }) => {
      const s = pos.get(e.from), t = pos.get(e.to), dx = t.x - s.x, dy = t.y - s.y;
      const [ga, gb] = HEAD_AT_START(e) ? [5, 1] : [1, 5], a = border(s, dx, dy, ga), b = 1 - border(t, dx, dy, gb);
      el.setAttribute("d", a < b ? `M${(s.x + a * dx).toFixed(1)},${(s.y + a * dy).toFixed(1)} L${(s.x + b * dx).toFixed(1)},${(s.y + b * dy).toFixed(1)}` : "");
    });
    pos.forEach(v => placeAt(v.el, v.x, v.y));
  };
  draw();

  // Dragging. A press that does not move is an ordinary click on the link.
  let drag = null;
  d.svg.addEventListener("dragstart", e => e.preventDefault());
  d.svg.addEventListener("pointerdown", e => {
    const a = e.target.closest(".rg-node");
    if (a && e.button === 0) { const v = pos.get(a.dataset.id); drag = { v, moved: false, x: e.clientX, y: e.clientY, dx: v.x - e.clientX, dy: v.y - e.clientY }; }
  });
  d.svg.addEventListener("pointermove", e => {
    if (!drag) return;
    if (!drag.moved) {
      if (Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 4) return;
      drag.moved = true; d.svg.setPointerCapture(e.pointerId); stage.classList.add("rg-dragging");
    }
    drag.v.x = Math.max(drag.v.w / 2 + 2, Math.min(W - drag.v.w / 2 - 2, e.clientX + drag.dx));
    drag.v.y = Math.max(RG_H / 2 + 2, Math.min(H - RG_H / 2 - 2, e.clientY + drag.dy));
    draw();
  });
  let justDragged = false;
  const end = () => { if (drag?.moved) { justDragged = true; setTimeout(() => { justDragged = false; }); } drag = null; stage.classList.remove("rg-dragging"); };
  d.svg.addEventListener("pointerup", end);
  d.svg.addEventListener("pointercancel", end);
  d.svg.addEventListener("click", e => { if (justDragged) e.preventDefault(); }, true);
}

// ---------------------------------------------------------------------------
// View 2: Nested families. A family is a box that contains its members (curves and smaller families), so only
// the quotients need arrows, and the limits dashed ones, drawn under the band. One band per genus, the highest at the top. The examples without relations are in a
// column of their own at the right.
// ---------------------------------------------------------------------------
function drawNestedView(stage, model, width) {
  const { nodes } = model, edges = withoutImplied(model.edges, "quotient");   // a quotient of a quotient gets no arrow of its own
  const AXIS = 88, PAD = 9, GAP = 8, BETWEEN = 66, STACK = 3;
  const members = new Map(nodes.map(n => [n.id, []])), box = new Map(), arrows = [], limits = edges.filter(e => e.kind === "limit");
  const inside = (id, other) => { for (let p = id; p; p = box.get(p)) if (p === other) return true; return false; };
  // An example is drawn once: a second family containing it (or a family of another genus) gets an arrow instead.
  edges.filter(e => e.kind !== "limit").forEach(e => {
    const s = model.byId.get(e.from), t = model.byId.get(e.to);
    if (e.kind === "member" && !box.has(e.from) && genusOf(s.r) === genusOf(t.r) && !inside(e.to, e.from)) { box.set(e.from, e.to); members.get(e.to).push(s); }
    else arrows.push(e);
  });
  // size of every box, and the position of what it contains relative to its centre
  const measure = (n, orders) => {
    const kids = (orders.get(n.id) || members.get(n.id)).map(k => measure(k, orders)), own = nodeWidth(n);
    if (!kids.length) return { n, w: own, h: RG_H, port: 0, kids };
    const w = own + kids.reduce((s, k) => s + k.w + GAP, 0) + PAD, h = Math.max(...kids.map(k => k.h)) + 2 * PAD;
    let x = -w / 2 + own;
    kids.forEach(k => { x += GAP / 2; k.dx = x + k.w / 2; x += k.w + GAP / 2; });
    return { n, w, h, port: -w / 2 + own / 2, kids };
  };
  const genera = [...new Set(nodes.map(n => genusOf(n.r)))].sort((a, b) => b - a);
  const roots = genera.map(g => nodes.filter(n => genusOf(n.r) === g && !box.has(n.id) && !n.alone));
  const alone = genera.map(g => nodes.filter(n => genusOf(n.r) === g && n.alone));
  const aloneWidth = Math.max(0, ...nodes.filter(n => n.alone).map(n => nodeWidth(n)));
  const columns = Math.max(...alone.map(list => Math.ceil(list.length / STACK)));
  const ASIDE = columns ? Math.max(columns * (aloneWidth + 8) + 28, 92) : 0;   // width of that column
  const random = seededRandom(26);
  let best = null, W = width;
  for (let t = 0; t < 50; t++) {                         // the order inside the boxes is tried at random, the rest is computed
    const orders = new Map([...members].map(([id, list]) => [id, t ? shuffled(list, random) : list]));
    const rows = roots.map(row => row.map(n => measure(n, orders)));
    const spot = new Map();                              // id -> its outermost box, and where it is attached in it
    const visit = (b, root, dx) => { spot.set(b.n.id, { root, dx, b }); b.kids.forEach(k => visit(k, root, dx + k.dx)); };
    rows.flat().forEach(b => visit(b, b, 0));
    const need = Math.max(...rows.map(r => r.reduce((s, b) => s + b.w + 10, 0)));
    W = Math.max(width, AXIS + need + 20 + ASIDE);
    const links = arrows.map(e => {
      const a = spot.get(e.from), b = spot.get(e.to);
      return { e, a: a.root, b: b.root, aId: e.from, bId: e.to, ao: a.dx + a.b.port, bo: b.dx + b.b.port, aShift: 0, bShift: 0 };
    });
    limits.forEach(e => {
      const a = spot.get(e.from).root, b = spot.get(e.to).root;
      if (a !== b) { (a.mates = a.mates || []).push(b); (b.mates = b.mates || []).push(a); }
    });
    const end = W - 20 - ASIDE;
    const crossings = layoutRows(rows, links, { left: AXIS, right: end, gap: Math.min(44, 10 + (end - AXIS - need) / 24), random, tries: 4 });
    if (best && crossings > best.crossings) continue;
    spreadEnds(links, ([it, o]) => it.x + o);
    const slack = (id, l) => links.some(o => o !== l && (o.aId === id || o.bId === id)) ? 3 : 14;   // less beside another arrow
    const lines = links.map(l => ({ l, a: l.a, ao: l.ao + l.aShift, as: slack(l.aId, l), b: l.b, bo: l.bo + l.bShift, bs: slack(l.bId, l), passes: l.chain.slice(1, -1).map(c => c[0]) }));
    const right = Math.max(end, ...rows.flat().map(b => b.x + b.w / 2));
    const cost = straighten(lines, rows, AXIS, right) + limitCost(limits, spot);
    if (!best || crossings < best.crossings || cost < best.cost) best = { crossings, cost, rows, lines, spot };
  }
  const { rows, lines, spot } = best;
  const under = limitArcs(limits, spot, rows.length), LANE = 12;   // the limits, and the room they need under each band
  W = Math.max(W, ...rows.flat().map(b => b.x + b.w / 2 + 20 + ASIDE));
  // the sideways pieces, by the row above them, and the tracks they need there
  const pieces = rows.map(() => []);
  lines.forEach(l => {
    const dir = Math.sign(l.b.row - l.a.row);
    let x = l.from;
    l.pieces = !dir ? [] : [...l.passes, { x: l.to, row: l.b.row }].flatMap(p => {
      if (Math.abs(p.x - x) < 0.5) return [];
      const above = dir > 0 ? p.row - 1 : p.row, piece = { above, from: x, to: p.x, x0: dir > 0 ? p.x : x, x1: dir > 0 ? x : p.x };
      pieces[above].push(piece);
      x = p.x;
      return [piece];
    });
  });
  const TRACK = 12, tracks = pieces.map(assignTracks), lane = under.map(n => n ? 14 + n * LANE : 0), between = tracks.map((n, i) => Math.max(BETWEEN, 46 + n * TRACK) + lane[i]);
  let y = columns ? 46 : 16;
  const bands = rows.map((row, i) => { const stack = Math.min(STACK, alone[i].length), h = Math.max(RG_H, stack * (RG_H + 6) - 6, ...row.map(b => b.h)), band = { top: y, mid: y + h / 2, bottom: y + h }; y += h + (i < rows.length - 1 ? between[i] : 0); return band; });
  const H = y + 16 + lane[rows.length - 1];

  const d = newDrawing(stage, W, H, "Families drawn as boxes containing their members, with arrows for the quotients and dashed arrows for the limits", 13);
  bands.forEach((b, i) => {
    svgEl("text", { class: "rg-genus", x: 16, y: b.mid + 5 }, d.back).textContent = `genus ${genera[i]}`;
    if (i) svgEl("line", { class: "rg-rule", x1: 16, x2: W - 16, y1: b.top - (between[i - 1] - lane[i - 1]) / 2, y2: b.top - (between[i - 1] - lane[i - 1]) / 2 }, d.back);
  });
  if (columns) {
    const x = W - ASIDE;
    svgEl("line", { class: "rg-rule", x1: x, x2: x, y1: 14, y2: H - 14 }, d.back);
    ["Without", "relations"].forEach((t, i) => { svgEl("text", { class: "rg-note", x: x + ASIDE / 2, y: 22 + 13 * i, "text-anchor": "middle" }, d.back).textContent = t; });
    alone.forEach((list, i) => list.forEach((n, k) => {
      const col = Math.floor(k / STACK), cols = Math.ceil(list.length / STACK), inCol = Math.min(STACK, list.length - col * STACK);
      placeAt(drawNode(d.nodes, n, nodeWidth(n)), x + ASIDE / 2 + (col - (cols - 1) / 2) * (aloneWidth + 8), bands[i].mid + (k % STACK - (inCol - 1) / 2) * (RG_H + 6));
    }));
  }
  const paint = (b, x, my) => {
    b.cy = my;
    if (!b.kids.length) { placeAt(drawNode(d.nodes, b.n, b.w), x, my); return; }
    const a = svgEl("a", { href: examplePage(b.n.id), class: `rg-node rg-box st-${b.n.r.status}`, "data-id": b.n.id, "aria-label": `${b.n.label}: ${plainText(b.n.r.name)}, a family with ${b.kids.length} recorded member${b.kids.length > 1 ? "s" : ""}` }, d.boxes);
    svgEl("rect", { x: -b.w / 2, y: -b.h / 2, width: b.w, height: b.h, rx: 9 }, a);
    svgEl("text", { x: b.port, y: 4, "text-anchor": "middle" }, a).textContent = b.n.label;
    placeAt(a, x, my);
    b.kids.forEach(k => paint(k, x + k.dx, my));
  };
  rows.forEach((row, i) => row.forEach(b => paint(b, b.x, bands[i].mid)));
  // The arrows: vertical through a band, sideways only between two bands, with rounded corners.
  lines.forEach(line => {
    const { l } = line, a = spot.get(l.e.from).b, b = spot.get(l.e.to).b, dir = Math.sign(l.b.row - l.a.row), f = v => v.toFixed(1);
    const { from, to } = line, [ga, gb] = HEAD_AT_START(l.e) ? [5, 0] : [0, 5];   // room for the head
    if (!dir) {
      const ya = a.cy - a.h / 2, yb = b.cy - b.h / 2, top = Math.min(ya, yb) - 28;
      drawEdge(d.links, l.e, `M${f(from)},${f(ya - ga)} C${f(from)},${f(top)} ${f(to)},${f(top)} ${f(to)},${f(yb - gb)}`);
      return;
    }
    const path = line.pieces.map(p => {
      const ty = (bands[p.above].bottom + lane[p.above] + bands[p.above + 1].top) / 2 + ((tracks[p.above] - 1) / 2 - p.track) * TRACK - 3;
      const side = Math.sign(p.to - p.from), c = Math.min(11, Math.abs(p.to - p.from) / 2);
      return ` V${f(ty - dir * c)} Q${f(p.from)},${f(ty)} ${f(p.from + side * c)},${f(ty)} H${f(p.to - side * c)} Q${f(p.to)},${f(ty)} ${f(p.to)},${f(ty + dir * c)}`;
    }).join("");
    drawEdge(d.links, l.e, `M${f(from)},${f(a.cy + dir * (a.h / 2 + ga))}${path} V${f(b.cy - dir * (b.h / 2 + gb))}`);
  });
  // The limits: down from the family, along under the band, and up to the limit.
  limits.forEach(e => {
    const { row, from, to, track } = e.arc, a = spot.get(e.from).b, b = spot.get(e.to).b, f = v => v.toFixed(1);
    const ty = bands[row].bottom + 12 + track * LANE, side = Math.sign(to - from) || 1, c = Math.min(9, Math.abs(to - from) / 2);
    drawEdge(d.links, e, `M${f(from)},${f(a.cy + a.h / 2 + 1)} V${f(ty - c)} Q${f(from)},${f(ty)} ${f(from + side * c)},${f(ty)} H${f(to - side * c)} Q${f(to)},${f(ty)} ${f(to)},${f(ty - c)} V${f(b.cy + b.h / 2 + 3)}`);
  });
}
const limitEnds = (e, spot) => [e.from, e.to].map(id => { const s = spot.get(id); return s.root.x + s.dx + s.b.port; });
// For the choice of the arrangement: short dashed arrows, which do not cross each other.
function limitCost(limits, spot) {
  const spans = limits.map(e => ({ row: spot.get(e.from).root.row, x: limitEnds(e, spot).sort((a, b) => a - b) }));
  let cost = spans.reduce((s, { x }) => s + x[1] - x[0], 0);
  spans.forEach((p, i) => spans.slice(0, i).forEach(q => {
    const [a, b] = p.x[0] < q.x[0] ? [p.x, q.x] : [q.x, p.x];
    if (p.row === q.row && b[0] < a[1] - 1 && a[1] < b[1] - 1 && b[0] > a[0] + 1) cost += 400;
  }));
  return cost;
}
// Sets e.arc = { row, from, to, track } for every limit (track 0 is the nearest to the band); returns the number of tracks under each row.
function limitArcs(limits, spot, count) {
  const ends = new Map();
  limits.forEach(e => {
    const [from, to] = limitEnds(e, spot);
    e.arc = { row: spot.get(e.from).root.row, from, to, track: 0 };
    [["from", e.from, to - from], ["to", e.to, from - to]].forEach(([end, id, way]) => { if (!ends.has(id)) ends.set(id, []); ends.get(id).push({ e, end, way }); });
  });
  ends.forEach(list => list.sort((p, q) => Math.sign(p.way) - Math.sign(q.way) || q.way - p.way).forEach(({ e, end }, i) => { e.arc[end] += (i - (list.length - 1) / 2) * 16; }));
  const done = [], tracks = Array(count).fill(0), span = a => [Math.min(a.from, a.to) - 8, Math.max(a.from, a.to) + 8];
  limits.map(e => e.arc).sort((a, b) => Math.abs(a.to - a.from) - Math.abs(b.to - b.from)).forEach(a => {
    while (done.some(o => o.row === a.row && o.track >= a.track && span(a)[0] < span(o)[1] && span(o)[0] < span(a)[1])) a.track++;
    tracks[a.row] = Math.max(tracks[a.row], a.track + 1);
    done.push(a);
  });
  return tracks;
}

// ---------------------------------------------------------------------------
// View 3: List. The relations in words, with the names; also the view to use on a narrow screen.
// ---------------------------------------------------------------------------
function drawListView(stage, model) {
  const { nodes, edges } = model;
  const line = n => `<div class="rg-line"><a class="label" href="${examplePage(n.id)}" data-id="${escapeAttr(n.id)}">${escapeHTML(n.label)}</a>${n.family ? '<span class="tag">family</span>' : ""} <span class="rg-name">${stripKnowls(n.r.name)}</span>${model.torsion ? statusHTML(n.r.status, n.r.conjecture) : ""}</div>`;
  // from the top of each chain down: the examples that others are related to, and under each of them those others
  const tree = kind => {
    // a limit is listed under its family, so its edge is read the other way round
    const own = kind === "limit" ? edges.filter(e => e.kind === kind).map(e => ({ from: e.to, to: e.from })) : withoutImplied(edges.filter(e => e.kind === kind), kind);
    const below = id => own.filter(e => e.to === id).map(e => model.byId.get(e.from)).sort((a, b) => compareExamples(a.r, b.r));
    const item = (n, path) => {
      const kids = path.includes(n.id) ? [] : below(n.id);
      return `<li>${line(n)}${kids.length ? `<ul>${kids.map(k => item(k, [...path, n.id])).join("")}</ul>` : ""}</li>`;
    };
    const tops = nodes.filter(n => own.some(e => e.to === n.id) && !own.some(e => e.from === n.id)).sort((a, b) => compareExamples(b.r, a.r));
    return tops.length ? `<ul>${tops.map(n => item(n, [])).join("")}</ul>` : '<p class="muted">None among the examples shown.</p>';
  };
  const others = edges.filter(e => e.kind === "other").map(e => `<li>${line(model.byId.get(e.from))}<ul><li>${escapeHTML(e.label)} ${line(model.byId.get(e.to))}</li></ul></li>`);
  const alone = nodes.filter(n => n.alone);
  stage.innerHTML = `<div class="rg-list">
    <section class="rg-list-member"><h3>Families and their members</h3>${tree("member")}</section>
    <section class="rg-list-quotient"><h3>Curves and families, and their quotients</h3>${tree("quotient")}</section>
    <section class="rg-list-limit"><h3>Families and the limits of their members</h3>${tree("limit")}</section>
    ${others.length ? `<section><h3>Other relations</h3><ul>${others.join("")}</ul></section>` : ""}
    ${alone.length ? `<section><h3>Without relations</h3><ul>${alone.map(n => `<li>${line(n)}</li>`).join("")}</ul></section>` : ""}
  </div>`;
  typeset(stage);
}

// ---------------------------------------------------------------------------
// The box: options, legend, description of the example under the pointer
// ---------------------------------------------------------------------------
const RELATION_VIEWS = [
  { id: "graph",  name: "Graph",           draw: drawGraphView,  keys: ["quotient", "member", "limit", "nodes"], hint: "Drag a node to move it; click it to open the example." },
  { id: "nested", name: "Nested families", draw: drawNestedView, keys: ["strong", "limit", "nested", "nodes"], hint: "Click a node or a box to open the example." },
  { id: "list",   name: "List",            draw: drawListView,   keys: [],                              hint: "Indented under each example: its members, its quotients, or its limits." },
];
const RELATION_KEYS = {
  quotient: '<span class="relgraph-key"><svg width="34" height="10"><line x1="1" y1="5" x2="33" y2="5" class="rg-edge rg-quotient"/></svg> A ⇢ B: B is a quotient of A</span>',
  member: '<span class="relgraph-key"><svg width="34" height="10"><line x1="1" y1="5" x2="33" y2="5" class="rg-edge rg-member"/></svg> A → B: A is a member of the family B</span>',
  strong: '<span class="relgraph-key"><svg width="34" height="12" class="rg-strong"><line x1="1" y1="6" x2="26" y2="6" class="rg-edge rg-quotient"/><path d="M24,1.5 L33,6 L24,10.5 z" class="rg-head rg-quotient"/></svg> A → B: B is a quotient of A</span>',
  limit: '<span class="relgraph-key"><svg width="34" height="12"><line x1="1" y1="6" x2="31" y2="6" class="rg-edge rg-limit"/><path d="M25,1.5 L32,6 L25,10.5" class="rg-open rg-limit"/></svg> A ⇢ B: B is a limit of the family A, not a member</span>',
  nested: '<span class="relgraph-key"><svg width="34" height="18"><g class="rg-node rg-box"><rect x="1" y="1" width="32" height="16" rx="5"/></g><g class="rg-node"><rect x="13" y="5" width="16" height="8" rx="4"/></g></svg> A inside B: A is a member of the family B</span>',
  nodes: '<span class="relgraph-key"><svg width="24" height="14"><g class="rg-node rg-family"><rect x="1" y="1" width="22" height="12" rx="3"/></g></svg> family</span><span class="relgraph-key"><svg width="24" height="14"><g class="rg-node"><rect x="1" y="1" width="22" height="12" rx="6"/></g></svg> curve</span>',
};
const RELATIONS_KEY = "ceresa-relations-view";           // the options are remembered in this browser

// Returns { show(id), setMatches(ids) }: show one of RELATION_VIEWS; fade the examples that are not in a set of ids
// (null: no filter). A faded example stays in its place, so that one still sees what the others are related to.
function renderRelationGraph(box, rows) {
  const edges = relationEdges(rows);
  const related = new Set(edges.flatMap(e => [e.from, e.to]));
  const nodes = rows.map(r => ({ r, id: r.id, label: labelOf(r), family: r.type === "family", alone: !related.has(r.id) }));
  const byId = new Map(nodes.map(n => [n.id, n]));

  let choice = {};
  try { choice = JSON.parse(localStorage.getItem(RELATIONS_KEY)) || {}; } catch (e) {}
  const save = () => { try { localStorage.setItem(RELATIONS_KEY, JSON.stringify(choice)); } catch (e) {} };
  let current = RELATION_VIEWS[0], matches = null;
  const view = () => current;
  const cache = {};

  box.innerHTML = `
    <div class="relgraph-bar">
      <div class="relgraph-legend"></div>
      <div class="relgraph-options">
        <label><input type="checkbox" data-option="torsion"> Colour by torsion</label>
        <button type="button" class="chip relgraph-reset">Reset layout</button>
      </div>
    </div>
    <div class="relgraph-stage"></div>
    <div class="relgraph-tip" hidden></div>`;
  const stage = box.querySelector(".relgraph-stage"), tip = box.querySelector(".relgraph-tip");
  const reset = box.querySelector(".relgraph-reset"), legend = box.querySelector(".relgraph-legend");
  let drawnWidth = 0;

  function draw() {
    const v = view();
    hideTip();
    drawnWidth = stage.clientWidth;
    box.classList.toggle("rg-by-torsion", !!choice.torsion);
    box.querySelectorAll("[data-option]").forEach(b => { b.checked = !!choice[b.dataset.option]; });
    reset.hidden = v.id !== "graph";
    const torsion = choice.torsion && v.id !== "list" ? Object.keys(STATUS).filter(s => nodes.some(n => n.r.status === s)).map(s => statusHTML(s)).join(" ") : "";
    legend.innerHTML = `${v.keys.map(k => RELATION_KEYS[k]).join("")}${torsion ? `<span class="relgraph-key">Torsion: ${torsion}</span>` : ""}<span class="muted">${v.hint}</span>`;
    // the nested families take a moment to compute: a drawing already made for this width is shown again
    const width = Math.max(drawnWidth, 320), key = `${v.id} ${width}`;
    stage.classList.toggle("rg-strong", v.id === "nested");
    if (cache[key]) stage.replaceChildren(cache[key]);
    else v.draw(stage, { nodes, edges, byId, cache, torsion: !!choice.torsion }, width);
    if (v.id === "nested") cache[key] = stage.firstElementChild;
    fade();
  }
  function fade() {
    const out = id => !!matches && !matches.has(id);
    stage.querySelectorAll("[data-id]").forEach(x => (x.closest(".rg-line") || x).classList.toggle("out", out(x.dataset.id)));
    stage.querySelectorAll("[data-from]").forEach(x => x.classList.toggle("out", out(x.dataset.from) && out(x.dataset.to)));
  }
  box.querySelectorAll("[data-option]").forEach(b => b.addEventListener("change", () => { choice[b.dataset.option] = b.checked; save(); draw(); }));
  reset.addEventListener("click", draw);

  // The example under the pointer (or with the keyboard focus): the examples related to it stay bright, and it is described.
  function hideTip() { tip.hidden = true; stage.classList.remove("rg-hot"); stage.querySelectorAll(".on").forEach(x => x.classList.remove("on")); }
  function showTip(el) {
    const n = byId.get(el.dataset.id);
    if (!n || view().id === "list") return;
    hideTip();
    const near = new Set([n.id]);
    edges.forEach(e => { if (e.from === n.id) near.add(e.to); if (e.to === n.id) near.add(e.from); });
    stage.classList.add("rg-hot");
    stage.querySelectorAll("[data-id]").forEach(x => x.classList.toggle("on", near.has(x.dataset.id)));
    stage.querySelectorAll("[data-from]").forEach(x => x.classList.toggle("on", x.dataset.from === n.id || x.dataset.to === n.id));
    const labels = f => edges.map(f).filter(Boolean).map(id => byId.get(id).label).sort().join(", ");
    const facts = [
      ["Quotient of", labels(e => e.kind === "quotient" && e.from === n.id && e.to)],
      ["Quotients", labels(e => e.kind === "quotient" && e.to === n.id && e.from)],
      ["Member of", labels(e => e.kind === "member" && e.from === n.id && e.to)],
      ["Members", labels(e => e.kind === "member" && e.to === n.id && e.from)],
      ["Limit of", labels(e => e.kind === "limit" && e.to === n.id && e.from)],
      ["Limits", labels(e => e.kind === "limit" && e.from === n.id && e.to)],
    ].filter(f => f[1]);
    tip.innerHTML = `<p><b class="rg-tip-label">${escapeHTML(n.label)}</b> ${stripKnowls(n.r.name)}</p>
      <p class="muted">${n.family ? `Family of dimension ${n.r.dimension ?? "not recorded"}` : "Curve"}, genus ${escapeHTML(n.r.genus)}. ${STATUS[n.r.status]?.long || ""}.</p>
      ${facts.map(([k, v]) => `<p>${k}: ${escapeHTML(v)}</p>`).join("")}`;
    typeset(tip);
    tip.hidden = false;
    // under the node (its label, for a box), or above it when there is no room in the window
    const target = (el.querySelector("text") || el).getBoundingClientRect(), b = box.getBoundingClientRect();
    const x = target.left + target.width / 2 - b.left - tip.offsetWidth / 2;
    const under = target.bottom + 14 + tip.offsetHeight < window.innerHeight;
    tip.style.left = `${Math.max(8, Math.min(b.width - tip.offsetWidth - 8, x))}px`;
    tip.style.top = `${under ? target.bottom - b.top + 12 : target.top - b.top - tip.offsetHeight - 12}px`;
  }
  stage.addEventListener("pointerover", e => {
    if (e.pointerType === "touch" || stage.classList.contains("rg-dragging")) return;
    const el = e.target.closest("[data-id]");
    if (el) showTip(el); else hideTip();
  });
  stage.addEventListener("pointerleave", hideTip);
  stage.addEventListener("pointerdown", () => { tip.hidden = true; });
  stage.addEventListener("focusin", e => { const el = e.target.closest("[data-id]"); if (el?.matches(":focus-visible")) showTip(el); });
  stage.addEventListener("focusout", hideTip);
  box.addEventListener("keydown", e => { if (e.key === "Escape") hideTip(); });

  // Drawn again when the width changes (not on a change of height, which the drawing itself causes).
  function refit() { if (!box.hidden && stage.clientWidth && Math.abs(stage.clientWidth - drawnWidth) > 1 && view().id !== "list") draw(); }
  if (window.ResizeObserver) { let wait = 0; new ResizeObserver(() => { clearTimeout(wait); wait = setTimeout(refit, 120); }).observe(stage); }
  return {
    show(id) { current = RELATION_VIEWS.find(v => v.id === id) || RELATION_VIEWS[0]; stage.scrollLeft = 0; draw(); },
    setMatches(ids) { matches = ids; fade(); },
  };
}
