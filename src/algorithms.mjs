// Traces hold independent snapshots so replay and stepping share one execution.
export function trace(kind, initial) {
  const frames = [{ kind, data: initial, event: ['ready'], line: -1, tone: 'ready' }];
  const push = (data, event, line, tone = 'compare') => frames.push({ kind, data, event, line, tone });
  return { frames, push };
}

const ascending = (a, b) => a - b;
const sorted = values => values.slice().sort(ascending);

export function sortTrace(id, values) {
  const items = values.map((value, key) => ({ value, key }));
  const { frames, push } = trace('bars', { items: items.slice() });
  let comparisons = 0;
  let moves = 0;
  let fixed = [];
  function step(event, line, active = [], tone = 'compare', extra = {}) {
    push({ items: items.slice(), active, fixed: fixed.slice(), comparisons, moves, ...extra }, event, line, tone);
  }
  function compare(a, b) {
    comparisons++;
    step(['compare', a.value, b.value], 1, [a.key, b.key]);
    return a.value - b.value;
  }
  function swap(a, b) {
    if (a === b) return;
    const left = items[a];
    const right = items[b];
    [items[a], items[b]] = [right, left];
    moves++;
    step(['swap', left.value, right.value], 2, [left.key, right.key], 'swap');
  }
  function place(index) {
    fixed.push(items[index].key);
    step(['fixed', items[index].value], 3, [], 'fixed');
  }

  function quick(lo, hi) {
    if (lo >= hi) {
      if (lo === hi) place(lo);
      return;
    }
    const pivot = items[hi];
    step(['pivot', pivot.value], 0, [pivot.key]);
    let boundary = lo;
    for (let i = lo; i < hi; i++) {
      if (compare(items[i], pivot) <= 0) swap(i, boundary++);
    }
    swap(boundary, hi);
    place(boundary);
    quick(lo, boundary - 1);
    quick(boundary + 1, hi);
  }
  function merge(lo, hi) {
    if (hi - lo < 2) return;
    const mid = Math.floor((lo + hi) / 2);
    step(['split', lo, hi - 1], 0, items.slice(lo, hi).map(item => item.key));
    merge(lo, mid);
    merge(mid, hi);
    const left = items.slice(lo, mid);
    const right = items.slice(mid, hi);
    const order = [];
    let a = 0;
    let b = 0;
    while (a < left.length && b < right.length) {
      order.push(compare(left[a], right[b]) <= 0 ? left[a++] : right[b++]);
    }
    order.push(...left.slice(a), ...right.slice(b));
    items.splice(lo, order.length, ...order);
    moves += order.length;
    step(['merge', lo, hi - 1], 2, order.map(item => item.key), 'swap');
  }
  function sift(root, size) {
    while (2 * root + 1 < size) {
      let child = 2 * root + 1;
      if (child + 1 < size && compare(items[child + 1], items[child]) > 0) child++;
      if (compare(items[child], items[root]) <= 0) return;
      swap(root, child);
      root = child;
    }
  }

  switch (id) {
    case 'bubble-sort':
      for (let end = items.length - 1; end > 0; end--) {
        let changed = false;
        for (let j = 0; j < end; j++) {
          if (compare(items[j], items[j + 1]) > 0) {
            swap(j, j + 1);
            changed = true;
          }
        }
        place(end);
        if (!changed) {
          fixed = items.map(item => item.key);
          step(['early'], 3, [], 'fixed');
          break;
        }
      }
      break;
    case 'selection-sort':
      for (let i = 0; i < items.length - 1; i++) {
        let min = i;
        step(['selectMin', i], 0, [items[i].key]);
        for (let j = i + 1; j < items.length; j++) {
          if (compare(items[j], items[min]) < 0) min = j;
        }
        swap(i, min);
        place(i);
      }
      break;
    case 'insertion-sort':
      for (let i = 1; i < items.length; i++) {
        const item = items[i];
        step(['insert', item.value], 0, [item.key]);
        let j = i;
        while (j > 0 && compare(items[j - 1], item) > 0) {
          swap(j - 1, j);
          j--;
        }
        step(['prefix', i], 3, items.slice(0, i + 1).map(entry => entry.key), 'fixed');
      }
      break;
    case 'quick-sort':
      quick(0, items.length - 1);
      break;
    case 'merge-sort':
      merge(0, items.length);
      break;
    case 'heap-sort':
      step(['heapify'], 0);
      for (let i = Math.floor(items.length / 2) - 1; i >= 0; i--) sift(i, items.length);
      for (let end = items.length - 1; end > 0; end--) {
        swap(0, end);
        place(end);
        sift(0, end);
      }
      break;
    case 'radix-sort':
      for (let exp = 1; exp <= Math.max(...values); exp *= 10) {
        const buckets = Array.from({ length: 10 }, () => []);
        step(['radix', exp], 0, [], 'compare');
        for (const item of items) {
          const digit = Math.floor(item.value / exp) % 10;
          buckets[digit].push(item);
          step(['bucket', item.value, digit], 1, [item.key], 'compare',
            { buckets: buckets.map(bucket => bucket.map(entry => entry.value)) });
        }
        items.splice(0, items.length, ...buckets.flat());
        moves += items.length;
        step(['collect'], 2, [], 'swap');
      }
      break;
    default:
      throw new Error('Unknown sorting algorithm');
  }

  fixed = items.map(item => item.key);
  step(['sorted', items.map(item => item.value).join(', ')], 3, [], 'done');
  return { frames, result: items.map(item => item.value) };
}

export function searchTrace(id, values, target) {
  const array = id === 'linear-search' ? values.slice() : sorted(values);
  const items = array.map((value, key) => ({ value, key }));
  const { frames, push } = trace('bars', { items, target });
  let comparisons = 0;
  function probe(index, range = [0, array.length - 1], line = 1) {
    comparisons++;
    push({ items, active: [index], range, comparisons, target }, ['probe', index, array[index], target], line);
    return Math.sign(array[index] - target);
  }
  function binary(lo, hi) {
    while (lo <= hi) {
      const mid = Math.floor((lo + hi) / 2);
      const relation = probe(mid, [lo, hi], 2);
      if (relation === 0) return mid;
      if (relation < 0) lo = mid + 1;
      else hi = mid - 1;
    }
    return -1;
  }
  let found = -1;
  const end = array.length - 1;
  switch (id) {
    case 'linear-search':
      for (let i = 0; i <= end; i++) {
        if (probe(i) === 0) {
          found = i;
          break;
        }
      }
      break;
    case 'binary-search':
      found = binary(0, end);
      break;
    case 'jump-search': {
      const block = Math.max(1, Math.floor(Math.sqrt(array.length)));
      let lo = 0;
      let hi = Math.min(block - 1, end);
      while (hi <= end && probe(hi, [lo, hi]) < 0) {
        lo = hi + 1;
        if (lo > end) break;
        hi = Math.min(hi + block, end);
      }
      for (let i = lo; i <= hi; i++) {
        const comparison = probe(i, [lo, hi], 2);
        if (comparison === 0) found = i;
        if (comparison >= 0) break;
      }
      break;
    }
    case 'interpolation-search': {
      let lo = 0;
      let hi = end;
      while (lo <= hi && array[lo] <= target && target <= array[hi]) {
        const mid = array[lo] === array[hi] ? lo
          : lo + Math.floor((target - array[lo]) * (hi - lo) / (array[hi] - array[lo]));
        const relation = probe(mid, [lo, hi]);
        if (relation === 0) {
          found = mid;
          break;
        }
        if (relation < 0) lo = mid + 1;
        else hi = mid - 1;
      }
      break;
    }
    case 'exponential-search': {
      const first = probe(0, [0, 0]);
      if (first === 0) {
        found = 0;
      } else if (first < 0) {
        let bound = 1;
        while (bound <= end && probe(bound, [Math.floor(bound / 2), bound]) < 0) bound *= 2;
        found = binary(Math.floor(bound / 2), Math.min(bound, end));
      }
      break;
    }
    case 'fibonacci-search': {
      let previous = 0;
      let current = 1;
      let next = 1;
      let offset = -1;
      while (next < array.length) {
        previous = current;
        current = next;
        next = previous + current;
      }
      while (next > 1) {
        const i = Math.min(offset + previous, end);
        const relation = probe(i, [offset + 1, Math.min(offset + next, end)]);
        if (relation === 0) {
          found = i;
          break;
        }
        if (relation < 0) {
          next = current;
          current = previous;
          previous = next - current;
          offset = i;
        } else {
          next = previous;
          current -= previous;
          previous = next - current;
        }
      }
      if (found < 0 && current && offset < end && probe(offset + 1, [offset + 1, end], 2) === 0) {
        found = offset + 1;
      }
      break;
    }
    default:
      throw new Error('Unknown searching algorithm');
  }
  push({ items, fixed: found < 0 ? [] : [found], comparisons, target },
    found < 0 ? ['notFound', target] : ['found', target, found], 3, 'done');
  return { frames, result: found };
}

function unionFind(nodes) {
  const parent = new Map(nodes.map(node => [node, node]));
  const size = new Map(nodes.map(node => [node, 1]));
  function find(node) {
    while (parent.get(node) !== node) {
      parent.set(node, parent.get(parent.get(node)));
      node = parent.get(node);
    }
    return node;
  }
  function join(a, b) {
    let u = find(a);
    let v = find(b);
    if (u === v) return false;
    if (size.get(u) < size.get(v)) [u, v] = [v, u];
    parent.set(v, u);
    size.set(u, size.get(u) + size.get(v));
    return true;
  }
  return { find, join };
}

export function graphTrace(id, graph) {
  const { nodes, edges, directed, start } = graph;
  const neighbors = new Map(nodes.map(node => [node, []]));
  edges.forEach(({ a, b }, index) => {
    neighbors.get(a).push({ to: b, index });
    if (!directed) neighbors.get(b).push({ to: a, index });
  });
  const { frames, push } = trace('graph', { graph });
  let visited = new Set();
  let selected = new Set();
  let distances;
  let frontier = [];
  let path = [];
  let result;
  function step(event, line, current = null, edge = null, tone = 'compare') {
    push({ graph, visited: [...visited], selected: [...selected], distances: distances ? { ...distances } : null,
      frontier: frontier.slice(), path: path.slice(), current, edge }, event, line, tone);
  }
  if (id === 'bfs' || id === 'dfs') {
    frontier = [start];
    let head = 0;
    function explore(node) {
      visited.add(node);
      step(['visit', node], 1, node);
      for (const { to, index } of neighbors.get(node)) {
        if (visited.has(to)) continue;
        selected.add(index);
        frontier.push(to);
        step(['discover', to, node], 2, to, index);
        explore(to);
        frontier.pop();
      }
    }
    if (id === 'dfs') {
      explore(start);
    } else {
      const queue = [start];
      const queued = new Set(queue);
      while (head < queue.length) {
        const node = queue[head++];
        visited.add(node);
        frontier = queue.slice(head);
        step(['visit', node], 1, node);
        for (const { to, index } of neighbors.get(node)) {
          if (queued.has(to)) continue;
          queued.add(to);
          selected.add(index);
          queue.push(to);
          frontier = queue.slice(head);
          step(['discover', to, node], 2, to, index);
        }
      }
    }
    frontier = [];
    result = [...visited];
    step(['order', result.join(' → ')], 3, null, null, 'done');
  } else if (id === 'dijkstra') {
    distances = Object.fromEntries(nodes.map(node => [node, node === start ? 0 : Infinity]));
    const parent = {};
    for (let i = 0; i < nodes.length; i++) {
      let node;
      for (const candidate of nodes) {
        if (!visited.has(candidate) && distances[candidate] < (node === undefined ? Infinity : distances[node])) node = candidate;
      }
      if (node === undefined) break;
      visited.add(node);
      if (parent[node] !== undefined) selected.add(parent[node]);
      step(['nearest', node, distances[node]], 1, node);
      for (const { to, index } of neighbors.get(node)) {
        const next = distances[node] + edges[index].weight;
        if (next < distances[to]) {
          distances[to] = next;
          parent[to] = index;
          step(['relax', to, next], 2, to, index, 'swap');
        }
      }
    }
    result = distances;
    step(['distances'], 3, null, null, 'done');
  } else if (id === 'topological-sort') {
    const degree = Object.fromEntries(nodes.map(node => [node, 0]));
    for (const { b } of edges) degree[b]++;
    const queue = nodes.filter(node => degree[node] === 0);
    let head = 0;
    frontier = queue.slice();
    step(['indegree', frontier.join(', ') || '∅'], 0);
    while (head < queue.length) {
      const node = queue[head++];
      frontier = queue.slice(head);
      visited.add(node);
      step(['topoTake', node], 1, node);
      for (const { to, index } of neighbors.get(node)) {
        degree[to]--;
        if (degree[to] === 0) queue.push(to);
        frontier = queue.slice(head);
        selected.add(index);
        step(['topoDegree', to, degree[to]], 2, to, index);
      }
    }
    result = visited.size === nodes.length ? [...visited] : null;
    step(result ? ['order', result.join(' → ')] : ['cycleDetected'], 3, null, null, 'done');
  } else if (id === 'hamiltonian-cycle') {
    path = [start];
    visited.add(start);
    function visit(node) {
      if (path.length === nodes.length) {
        const close = neighbors.get(node).find(({ to }) => to === start);
        if (!close) return false;
        selected.add(close.index);
        path.push(start);
        return true;
      }
      for (const { to, index } of neighbors.get(node)) {
        if (visited.has(to)) continue;
        path.push(to);
        visited.add(to);
        selected.add(index);
        step(['tryNode', to], 1, to, index);
        if (visit(to)) return true;
        path.pop();
        visited.delete(to);
        selected.delete(index);
        step(['backtrack', to], 2, node, index);
      }
      return false;
    }
    result = nodes.length > 2 && visit(start) ? path.slice() : null;
    step(result ? ['cycle', result.join(' → ')] : ['noCycle'], 3, null, null, 'done');
  } else if (id === 'eulerian-cycle') {
    const odd = nodes.filter(node => neighbors.get(node).length % 2 !== 0);
    if (odd.length) {
      result = null;
      step(['oddDegree', odd.join(', ')], 0, null, null, 'done');
    } else {
      const root = neighbors.get(start).length ? start : nodes.find(node => neighbors.get(node).length) ?? start;
      frontier = [root];
      const cursors = new Map(nodes.map(node => [node, 0]));
      while (frontier.length) {
        const node = frontier.at(-1);
        const adjacent = neighbors.get(node);
        let index = cursors.get(node);
        while (index < adjacent.length && selected.has(adjacent[index].index)) index++;
        cursors.set(node, index + 1);
        if (index < adjacent.length) {
          const next = adjacent[index];
          selected.add(next.index);
          frontier.push(next.to);
          step(['follow', node, next.to], 1, next.to, next.index);
        } else {
          path.push(frontier.pop());
          step(['cycleAdd', node], 2, node);
        }
      }
      path.reverse();
      result = selected.size === edges.length ? path.slice() : null;
      step(result ? ['cycle', result.join(' → ')] : ['disconnectedEdges'], 3, null, null, 'done');
    }
  } else {
    const { find, join } = unionFind(nodes);
    function take(index) {
      const { a, b, weight } = edges[index];
      if (!join(a, b)) return false;
      selected.add(index);
      step(['takeEdge', a, b, weight], 2, b, index, 'fixed');
      return true;
    }
    if (id === 'prim') {
      for (const root of [start, ...nodes.filter(node => node !== start)]) {
        if (visited.has(root)) continue;
        visited.add(root);
        step(['component', root], 0, root);
        while (true) {
          let best = -1;
          for (const [i, { a, b, weight }] of edges.entries()) {
            if (visited.has(a) !== visited.has(b) && (best < 0 || weight < edges[best].weight)) best = i;
          }
          if (best < 0) break;
          const { a, b } = edges[best];
          visited.add(a);
          visited.add(b);
          take(best);
        }
      }
    } else if (id === 'kruskal') {
      const ordered = edges.map((_, index) => index).sort((a, b) => edges[a].weight - edges[b].weight);
      for (const index of ordered) {
        const { a, b } = edges[index];
        step(['consider', a, b], 1, b, index);
        if (!take(index)) step(['skipEdge', a, b], 2, b, index);
      }
    } else if (id === 'boruvka') {
      while (true) {
        const cheapest = new Map();
        for (const [index, { a, b, weight }] of edges.entries()) {
          const left = find(a);
          const right = find(b);
          if (left === right) continue;
          for (const component of [left, right]) {
            if (!cheapest.has(component) || weight < edges[cheapest.get(component)].weight) {
              cheapest.set(component, index);
            }
          }
        }
        if (!cheapest.size) break;
        step(['components', cheapest.size], 1);
        for (const index of cheapest.values()) take(index);
      }
    } else {
      throw new Error('Unknown graph algorithm');
    }
    const indices = [...selected];
    const weight = indices.reduce((sum, index) => sum + edges[index].weight, 0);
    result = { edges: indices, weight, components: nodes.length - indices.length };
    step(['mst', weight, result.components], 3, null, null, 'done');
  }
  return { frames, result };
}

