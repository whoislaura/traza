export function escapeText(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[character]);
}

const label = escapeText;
const infinity = value => value === Infinity ? '∞' : value;

function notes(frame, t) {
  const { data, kind } = frame;
  const notes = [];
  if (kind === 'bars') {
    notes.push([t('array'), data.items.map(item => item.value).join(', ')]);
    if (data.target !== undefined) notes.push([t('target'), data.target]);
    if (data.buckets) notes.push([t('bins'), data.buckets.map((bucket, index) =>
      bucket.length ? index + ': ' + bucket.join(', ') : '').filter(Boolean).join(' · ')]);
  }
  if (kind === 'graph') {
    if (data.visited?.length) notes.push([t('visited'), data.visited.join(', ')]);
    if (data.frontier?.length) notes.push([t('queue'), data.frontier.join(' → ')]);
    if (data.path?.length) notes.push([t('path'), data.path.join(' → ')]);
    if (data.distances) notes.push([t('distancesList'), Object.entries(data.distances)
      .map(([node, distance]) => node + ' ' + infinity(distance)).join(' · ')]);
    const describe = ({ a, b, weight }) => a + (data.graph.directed ? ' → ' : ' – ') + b
      + (data.graph.weighted ? ' (' + weight + ')' : '');
    notes.push([t('graphEdges'), data.graph.edges.map(describe).join(', ') || '∅']);
    if (data.selected?.length) notes.push([t('selectedEdges'), data.selected.map(index => describe(data.graph.edges[index])).join(', ')]);
  }
  if (kind === 'tree') {
    if (data.table) notes.push([t('table'), data.table.map(([key, value]) => (key === ' ' ? '␣' : key) + ' ' + value).join(' · ')]);
    if (data.list?.length) notes.push([t('array'), data.list.join(', ')]);
  }
  if (kind === 'points') {
    notes.push([t('points'), data.points.map(point => '(' + point.join(', ') + ')').join(' ')]);
    if (data.path?.length) notes.push([t('path'), data.path.map(point => '(' + point.join(', ') + ')').join(' → ')]);
  }
  if (kind === 'sequence') {
    const count = data.circular ? data.size : data.slots.length;
    const order = Array.from({ length: count }, (_, index) =>
      data.slots[data.circular ? (index + data.head) % data.slots.length : index]);
    notes.push([data.circular ? t('queue') : t('values'), order.join(', ') || '∅']);
  }
  return notes.length ? '<dl class="plot-notes">' + notes.map(([term, value]) =>
    '<div><dt>' + label(term) + '</dt><dd>' + label(value) + '</dd></div>').join('') + '</dl>' : '';
}

function barPlot(container, data, t) {
  const { items, active = [], fixed = [], range } = data;
  if (container.dataset.kind !== 'bars' || container.querySelectorAll('.bar-column').length !== items.length) {
    container.innerHTML = '<div class="plot-surface bar-plot" aria-hidden="true"><div class="scale"></div>'
      + '<div class="bar-grid"></div><div class="bar-columns">'
      + items.map(() => '<div class="bar-column"><div class="bar-fill"><span></span></div></div>').join('')
      + '</div><div class="bar-indices">' + items.map((_, index) => '<span>' + index + '</span>').join('')
      + '</div></div><div class="plot-detail"></div>';
  }
  const barGroup = container.querySelector('.bar-columns');
  const columns = barGroup.children;
  const high = Math.max(10, Math.ceil(Math.max(...items.map(item => item.value)) / 10) * 10);
  const scale = [high, Math.round(high * .75), Math.round(high * .5), Math.round(high * .25), 0].join(',');
  if (container.querySelector('.scale').dataset.values !== scale) {
    const scaleElement = container.querySelector('.scale');
    scaleElement.dataset.values = scale;
    scaleElement.innerHTML = scale.split(',').map(value => '<span>' + value + '</span>').join('');
  }
  barGroup.style.setProperty('--length', items.length);
  container.querySelector('.bar-indices').style.setProperty('--length', items.length);
  for (const [index, { key, value }] of items.entries()) {
    const column = columns[key];
    column.style.setProperty('--slot', index);
    column.style.setProperty('--ratio', Math.max(1, value * 100 / high) + '%');
    column.dataset.state = fixed.includes(key) ? 'fixed' : active.includes(key) ? data.tone : 'rest';
    column.classList.toggle('out', !!range && (index < range[0] || index > range[1]) && !active.includes(key));
    column.querySelector('span').textContent = value;
  }
  container.querySelector('.plot-detail').innerHTML = notes({ kind: 'bars', data }, t);
}

function graphPlot(data, id) {
  const { graph, current, edge: activeEdge, visited = [], selected = [], distances } = data;
  const { nodes, edges, directed, weighted } = graph;
  const coords = Object.fromEntries(nodes.map((node, index) => {
    const angle = index * 2 * Math.PI / nodes.length - Math.PI / 2;
    return [node, [300 + 190 * Math.cos(angle), 145 + 101 * Math.sin(angle)]];
  }));
  const marker = '<defs><marker id="' + id + '-arrow" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto">'
    + '<path d="M0 0L7 3.5L0 7Z" fill="context-stroke"/></marker></defs>';
  const links = edges.map(({ a, b, weight }, index) => {
    const [x, y] = coords[a];
    const [tx, ty] = coords[b];
    const ox = tx - x;
    const oy = ty - y;
    const distance = Math.hypot(ox, oy);
    const nx = ox / distance;
    const ny = oy / distance;
    const double = directed && edges.some(edge => edge.a === b && edge.b === a);
    const bow = double ? 17 : 0;
    const cx = (x + tx) / 2 - ny * bow;
    const cy = (y + ty) / 2 + nx * bow;
    const shorten = directed ? 26 : 20;
    const state = index === activeEdge ? ' is-active' : selected.includes(index) ? ' is-fixed' : '';
    const line = '<path class="diagram-edge' + state + '" d="M' + (x + nx * 20) + ',' + (y + ny * 20)
      + ' Q' + cx + ',' + cy + ' ' + (tx - nx * shorten) + ',' + (ty - ny * shorten) + '"'
      + (directed ? ' marker-end="url(#' + id + '-arrow)"' : '') + '/>';
    return line + (weighted ? '<text class="edge-label" x="' + cx + '" y="' + (cy - 5) + '">' + weight + '</text>' : '');
  }).join('');
  const vertices = nodes.map(node => {
    const [x, y] = coords[node];
    const state = node === current ? ' is-active' : visited.includes(node) ? ' is-fixed' : '';
    return '<g class="diagram-node' + state + '" transform="translate(' + x + ' ' + y + ')">'
      + '<circle r="20"/><text dy="5">' + label(node) + '</text></g>'
      + (distances ? '<text class="distance-label" x="' + x + '" y="' + (y + 35) + '">'
        + label(infinity(distances[node])) + '</text>' : '');
  }).join('');
  return '<div class="plot-surface graph-plot"><svg viewBox="40 0 520 300" aria-hidden="true">' + marker + links + vertices + '</svg></div>';
}

function sequencePlot(data, t) {
  if (!data.slots.length) return empty(t);
  return '<div class="plot-surface sequence-plot"><div class="sequence-slots">'
    + data.slots.map((value, index) => {
      const write = (data.head + data.size) % data.slots.length;
      const status = data.circular
        ? [index === data.head && data.size > 0 ? t('front') : '', index === write && data.size < data.slots.length ? t('back') : ''].filter(Boolean).join(' · ')
        : '';
      const edge = index < data.slots.length - 1 && !data.circular
        ? '<span class="sequence-link" aria-hidden="true">' + (data.doubly ? '⇄' : '→') + '</span>' : '';
      return '<div class="sequence-slot"><span class="sequence-index">' + label(t('slot', index))
        + '</span><span class="sequence-node' + (index === data.match ? ' is-active' : '') + '">'
        + label(value ?? '—') + '</span><span class="sequence-status">' + label(status) + '</span></div>' + edge;
    }).join('') + '</div>' + (data.circular && data.size === data.slots.length ? '<p>' + label(t('full')) + '</p>' : '') + '</div>';
}

function empty(t) {
  return '<div class="plot-surface empty-plot"><p>' + label(t('emptyVisual')) + '</p></div>';
}

function treePlot(data, t) {
  if (!data.roots.length) return empty(t);
  let cursor = 0;
  let maxDepth = 0;
  const positions = [];
  const edges = [];
  const leaves = [];
  function place(node, depth) {
    if (!node) return { x: cursor++ };
    maxDepth = Math.max(maxDepth, depth);
    const branches = node.children.length ? node.children.map(child => place(child, depth + 1)) : [];
    const x = branches.length ? (branches[0].x + branches.at(-1).x) / 2 : cursor++;
    const positioned = { ...node, x, depth };
    if (!node.children.length) leaves.push(positioned);
    branches.forEach((child, index) => { if (child.depth !== undefined) edges.push([positioned, child, index]); });
    positions.push(positioned);
    return positioned;
  }
  for (const node of data.roots) place(node, 0);
  const wide = positions.some(node => node.keys.length > 1);
  const spacing = wide ? 104 : 58;
  const width = Math.max(320, cursor * spacing + 40);
  const height = Math.max(190, maxDepth * 62 + 102);
  const pad = (width - (cursor - 1) * spacing) / 2;
  const x = node => pad + node.x * spacing;
  const y = node => 37 + node.depth * 62;
  const paths = edges.map(([from, to, index]) => '<line class="diagram-edge" x1="' + x(from) + '" x2="' + x(to)
    + '" y1="' + (y(from) + 17) + '" y2="' + (y(to) - 16) + '"/>'
    + (from.bits ? '<text class="edge-label" x="' + (x(from) + x(to)) / 2 + '" y="' + ((y(from) + y(to)) / 2 + 2) + '">' + index + '</text>' : ''));
  if (data.linkedLeaves) {
    for (const [index, leaf] of leaves.entries()) {
      const next = leaves[index + 1];
      if (next) paths.push('<path class="diagram-edge leaf-edge" d="M' + x(leaf) + ',' + (y(leaf) + 16)
        + ' q0,18 12,18 H' + (x(next) - 12) + ' q12,0 12,-18"/>');
    }
  }
  const shapes = positions.map(node => {
    const isActive = data.activeIds?.includes(node.id) || node.keys.some(key => data.active?.includes(key));
    const state = isActive ? ' is-active' : node.color ? ' is-red' : node.fixed ? ' is-fixed' : '';
    const keys = node.keys.join(' · ');
    const size = Math.max(34, keys.length * 7 + 14);
    return '<g class="diagram-node' + state + '" transform="translate(' + x(node) + ' ' + y(node) + ')">'
      + '<rect x="' + (-size / 2) + '" y="-16" width="' + size + '" height="32" rx="10"/>'
      + '<text dy="5">' + label(keys) + '</text>'
      + (node.note != null || node.balance != null || node.color
        ? '<text class="node-note" dy="-22">' + label(node.note ?? node.balance ?? 'R') + '</text>' : '') + '</g>';
  }).join('');
  const descriptions = edges.map(([from, to]) => from.keys.join(', ') + ' → ' + to.keys.join(', '));
  const topology = descriptions.length ? descriptions.join(' · ') : data.roots.map(node => node.keys.join(', ')).join(' · ');
  return '<div class="plot-surface tree-plot" tabindex="0" role="group" aria-label="' + label(t('chart'))
    + '"><svg width="' + width + '" height="' + height + '" viewBox="0 0 ' + width + ' ' + height
    + '" aria-hidden="true">' + paths.join('') + shapes + '</svg></div>'
    + '<p class="sr-only">' + label(t('treeDescription') + ': ' + topology) + '</p>'
    + (data.linkedLeaves ? '<dl class="plot-notes"><div><dt>' + label(t('leafLinks')) + '</dt><dd>'
      + label(leaves.map(node => node.keys.join(', ')).join(' → ')) + '</dd></div></dl>' : '');
}

function pointPlot(data) {
  const coords = ([x, y]) => [40 + x * 4.4, 250 - y * 2.2];
  const points = data.path.map(point => coords(point).join(',')).join(' ');
  const outline = data.closed ? 'polygon' : 'polyline';
  const dots = data.points.map((point, index) => {
    const [x, y] = coords(point);
    const state = data.active === point ? ' is-active' : data.closed && data.path.includes(point) ? ' is-fixed' : '';
    return '<g class="point-mark' + state + '"><circle cx="' + x + '" cy="' + y + '" r="6"/><text x="'
      + (x + 8) + '" y="' + (y - 5) + '">' + (index + 1) + '</text></g>';
  }).join('');
  return '<div class="plot-surface points-plot"><svg viewBox="0 0 520 280" aria-hidden="true">'
    + '<path class="diagram-edge grid-axis" d="M40 29V250H480"/><text class="edge-label" x="40" y="267">0</text>'
    + '<text class="edge-label" x="480" y="267">100</text><text class="edge-label" x="23" y="34">100</text>'
    + '<' + outline + ' class="hull-line' + (data.closed ? ' is-fixed' : '') + '" points="' + points
    + '"/>' + dots + '</svg></div>';
}

export function paintPlot(container, frame, t) {
  const { kind, data, tone } = frame;
  if (kind === 'bars') {
    barPlot(container, { ...data, tone }, t);
  } else {
    const focused = container.contains(document.activeElement);
    const plots = { graph: graphPlot, sequence: sequencePlot, tree: treePlot, points: pointPlot };
    container.innerHTML = plots[kind](data, kind === 'graph' ? container.id : t) + notes(frame, t);
    if (focused) container.querySelector('[tabindex]')?.focus({ preventScroll: true });
  }
  container.dataset.kind = kind;
}

