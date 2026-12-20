import { trace } from './algorithms.mjs';

function treeNode(keys, children = [], options = {}) {
  return { keys: Array.isArray(keys) ? keys : [keys], children, ...options };
}

export function linearTrace(id, operations) {
  const circular = id === 'circular-queue';
  const doubly = id === 'doubly-linked-list';
  const capacity = 8;
  const slots = circular ? Array(capacity).fill(null) : [];
  let head = 0;
  let size = 0;
  let next = null;
  let match = null;
  function snapshot() {
    const values = [];
    for (let node = next; node; node = node.next) values.push(node.value);
    return { slots: circular ? slots.slice() : values, head, size, circular, doubly, match };
  }
  const { frames, push } = trace('sequence', snapshot());
  for (const { op, value } of operations) {
    match = null;
    if (circular) {
      if (op === 'add') {
        if (size === capacity) {
          push(snapshot(), ['queueFull', capacity], 1);
          continue;
        }
        const index = (head + size) % capacity;
        slots[index] = value;
        size++;
        match = index;
        push(snapshot(), ['enqueue', value, index], 1, 'swap');
      } else if (size) {
        const removed = slots[head];
        slots[head] = null;
        head = (head + 1) % capacity;
        size--;
        push(snapshot(), ['dequeue', removed, head], 2, 'fixed');
      } else {
        push(snapshot(), ['empty'], 2);
      }
    } else if (op === 'add') {
      const newNode = { value, next, prev: null };
      if (doubly && next) next.prev = newNode;
      next = newNode;
      size++;
      match = 0;
      push(snapshot(), ['prepend', value], 1, 'swap');
    } else if (op === 'remove') {
      if (!next) {
        push(snapshot(), ['empty'], 2);
        continue;
      }
      const removed = next;
      next = next.next;
      if (doubly && next) next.prev = null;
      size--;
      push(snapshot(), ['removeHead', removed.value], 2, 'fixed');
    } else {
      let node = next;
      let index = 0;
      if (doubly && op === 'back') {
        if (node) while (node.next) node = node.next;
        index = size - 1;
      }
      while (node && node.value !== value) {
        match = index;
        push(snapshot(), ['inspect', node.value], 3);
        node = op === 'back' ? node.prev : node.next;
        index += op === 'back' ? -1 : 1;
      }
      match = node ? index : null;
      push(snapshot(), node ? ['found', value, index] : ['notFound', value], 3, 'fixed');
    }
  }
  const final = snapshot();
  const values = circular ? Array.from({ length: size }, (_, offset) => slots[(head + offset) % capacity]) : final.slots;
  push(final, ['size', size], 3, 'done');
  return { frames, result: values };
}

function heapInsert(heap, value, less, change = () => {}) {
  heap.push(value);
  change(heap.length - 1);
  let i = heap.length - 1;
  while (i > 0) {
    const parent = Math.floor((i - 1) / 2);
    if (!less(heap[i], heap[parent])) break;
    [heap[i], heap[parent]] = [heap[parent], heap[i]];
    change(parent, i);
    i = parent;
  }
}

function heapExtract(heap, less, change = () => {}) {
  const top = heap[0];
  const last = heap.pop();
  if (heap.length === 0) return top;
  heap[0] = last;
  change(0);
  let root = 0;
  while (root * 2 + 1 < heap.length) {
    let child = root * 2 + 1;
    if (child + 1 < heap.length && less(heap[child + 1], heap[child])) child++;
    if (!less(heap[child], heap[root])) break;
    [heap[child], heap[root]] = [heap[root], heap[child]];
    change(root, child);
    root = child;
  }
  return top;
}

export function heapTrace(operations) {
  const heap = [];
  const { frames, push } = trace('tree', { roots: [] });
  const less = (a, b) => a < b;
  function node(index) {
    if (index >= heap.length) return null;
    return treeNode(heap[index], [node(index * 2 + 1), node(index * 2 + 2)]);
  }
  function step(event, line, index, tone = 'compare') {
    push({ roots: heap.length ? [node(0)] : [], active: index === undefined ? [] : [heap[index]], list: heap.slice() },
      event, line, tone);
  }
  for (const { op, value } of operations) {
    if (op === 'add') {
      heapInsert(heap, value, less, (i, j) => {
        step(j === undefined ? ['heapAdd', value] : ['heapUp', heap[i]], j === undefined ? 0 : 1, i, 'swap');
      });
    } else if (heap.length) {
      const top = heap[0];
      heapExtract(heap, less, (i, j) => {
        step(j === undefined ? ['heapReplace', heap[i]] : ['heapDown', heap[i]], 2, i, 'swap');
      });
      step(['heapRemove', top], 2, undefined, 'fixed');
    } else {
      step(['empty'], 2);
    }
  }
  step(['size', heap.length], 3, undefined, 'done');
  return { frames, result: heap.slice() };
}

export function trieTrace(operations) {
  const root = { value: '∅', next: new Map(), word: false };
  const words = new Set();
  const { frames, push } = trace('tree', { roots: [treeNode('∅')] });
  let index = 0;
  root.id = index++;
  function snapshot(node) {
    return treeNode(node.value, [...node.next.values()].map(snapshot), { id: node.id, fixed: node.word });
  }
  function step(event, line, node, tone = 'compare') {
    push({ roots: [snapshot(root)], activeIds: node ? [node.id] : [], list: [...words] }, event, line, tone);
  }
  for (const { op, value } of operations) {
    let node = root;
    for (const letter of value) {
      if (node.next.has(letter)) {
        node = node.next.get(letter);
        step(['trieFollow', letter], 0, node);
      } else if (op === 'add') {
        const next = { value: letter, next: new Map(), word: false, id: index++ };
        node.next.set(letter, next);
        node = next;
        step(['trieCreate', letter], 1, node, 'swap');
      } else {
        node = null;
        break;
      }
    }
    if (op === 'add') {
      node.word = true;
      words.add(value);
      step(['trieStore', value], 2, node, 'fixed');
    } else {
      step([node?.word ? 'trieFound' : 'notFound', value], 3, node, 'fixed');
    }
  }
  step(['size', words.size], 3, null, 'done');
  return { frames, result: [...words] };
}

const height = node => node?.height ?? 0;
function update(node) {
  node.height = 1 + Math.max(height(node.left), height(node.right));
  return node;
}
function rotateLeft(node) {
  const right = node.right;
  node.right = right.left;
  right.left = update(node);
  return update(right);
}
function rotateRight(node) {
  const left = node.left;
  node.left = left.right;
  left.right = update(node);
  return update(left);
}
function red(node) {
  return node?.red === true;
}
function rotateColor(node, rotation) {
  const next = rotation(node);
  next.red = node.red;
  node.red = true;
  return next;
}

export function binaryTreeTrace(id, operations) {
  let root = null;
  let change = [];
  const values = new Set();
  const { frames, push } = trace('tree', { roots: [] });
  const avl = id === 'avl-tree';
  const rb = id === 'red-black-tree';
  const splaying = id === 'splay-tree';
  function snapshot(node) {
    return node ? treeNode(node.value, [snapshot(node.left), snapshot(node.right)],
      { color: rb && node.red ? 'red' : null, balance: avl ? height(node.left) - height(node.right) : null }) : null;
  }
  function step(event, line, value, tone = 'compare') {
    push({ roots: root ? [snapshot(root)] : [], active: value === undefined ? [] : [value] }, event, line, tone);
  }
  function visit(value) {
    let node = root;
    while (node) {
      step(['inspect', node.value], 0, node.value);
      if (node.value === value) return true;
      node = value < node.value ? node.left : node.right;
    }
    return false;
  }
  function insert(node, value) {
    if (!node) return { value, left: null, right: null, height: 1, red: rb };
    if (value < node.value) node.left = insert(node.left, value);
    else node.right = insert(node.right, value);
    update(node);
    if (avl) {
      const balance = height(node.left) - height(node.right);
      if (balance > 1) {
        if (value > node.left.value) node.left = rotateLeft(node.left);
        change.push(['rotateRight', node.value]);
        return rotateRight(node);
      }
      if (balance < -1) {
        if (value < node.right.value) node.right = rotateRight(node.right);
        change.push(['rotateLeft', node.value]);
        return rotateLeft(node);
      }
    }
    if (rb) {
      if (red(node.right) && !red(node.left)) {
        change.push(['rotateLeft', node.value]);
        node = rotateColor(node, rotateLeft);
      }
      if (red(node.left) && red(node.left.left)) {
        change.push(['rotateRight', node.value]);
        node = rotateColor(node, rotateRight);
      }
      if (red(node.left) && red(node.right)) {
        node.red = !node.red;
        node.left.red = !node.left.red;
        node.right.red = !node.right.red;
        change.push(['flipColors', node.value]);
      }
    }
    return node;
  }
  function splay(node, value) {
    if (!node || node.value === value) return node;
    if (value < node.value) {
      if (!node.left) return node;
      if (value < node.left.value) {
        node.left.left = splay(node.left.left, value);
        node = rotateRight(node);
      } else if (value > node.left.value) {
        node.left.right = splay(node.left.right, value);
        if (node.left.right) node.left = rotateLeft(node.left);
      }
      return node.left ? rotateRight(node) : node;
    }
    if (!node.right) return node;
    if (value > node.right.value) {
      node.right.right = splay(node.right.right, value);
      node = rotateLeft(node);
    } else if (value < node.right.value) {
      node.right.left = splay(node.right.left, value);
      if (node.right.left) node.right = rotateRight(node.right);
    }
    return node.right ? rotateLeft(node) : node;
  }
  function remove(node, value) {
    if (value < node.value) node.left = remove(node.left, value);
    else if (value > node.value) node.right = remove(node.right, value);
    else {
      if (!node.left) return node.right;
      if (!node.right) return node.left;
      let successor = node.right;
      while (successor.left) successor = successor.left;
      node.value = successor.value;
      node.right = remove(node.right, successor.value);
    }
    return update(node);
  }

  for (const { op, value } of operations) {
    const exists = visit(value);
    change = [];
    if (op === 'add' && !exists) {
      root = insert(root, value);
      values.add(value);
      if (rb) root.red = false;
      if (splaying) root = splay(root, value);
      step(['treeAdd', value], 1, value, 'swap');
      for (const event of change) step(event, 2, value, 'swap');
      if (splaying) step(['splay', root.value], 2, root.value, 'fixed');
    } else if (op === 'remove' && exists) {
      root = remove(root, value);
      values.delete(value);
      step(['treeRemove', value], 2, undefined, 'fixed');
    } else if (op === 'find') {
      if (splaying && root) {
        root = splay(root, value);
        step(['splay', root.value], 2, root.value, 'swap');
      }
      step([exists ? 'trieFound' : 'notFound', value], 3, exists ? value : undefined, 'fixed');
    } else {
      step([exists ? 'duplicate' : 'notFound', value], 3, exists ? value : undefined);
    }
  }
  step(['size', values.size], 3, undefined, 'done');
  return { frames, result: { keys: [...values].sort((a, b) => a - b), root: snapshot(root) } };
}

export function multiwayTrace(id, operations) {
  const plus = id === 'b-plus-tree';
  let root = { keys: [], children: [] };
  const values = new Set();
  const { frames, push } = trace('tree', { roots: [] });
  function snapshot(node) {
    return treeNode(node.keys.slice(), node.children.map(snapshot), { fixed: plus && node.children.length === 0 });
  }
  function step(event, line, key, tone = 'compare') {
    push({ roots: root.keys.length ? [snapshot(root)] : [], active: key === undefined ? [] : [key], linkedLeaves: plus },
      event, line, tone);
  }
  function position(node, value, leaf = false) {
    const index = node.keys.findIndex(key => plus && !leaf ? key > value : key >= value);
    return index === -1 ? node.keys.length : index;
  }
  function insert(node, value, splits) {
    const leaf = node.children.length === 0;
    const i = position(node, value, leaf);
    if (leaf) {
      node.keys.splice(i, 0, value);
    } else {
      const sibling = insert(node.children[i], value, splits);
      if (sibling) {
        node.keys.splice(i, 0, sibling.key);
        node.children.splice(i + 1, 0, sibling.right);
      }
    }
    if (node.keys.length <= 3) return null;
    const mid = Math.floor(node.keys.length / 2);
    const key = node.keys[mid];
    const right = { keys: node.keys.splice(plus && leaf ? mid : mid + 1), children: node.children.splice(mid + 1) };
    if (plus && leaf) {
      right.next = node.next;
      node.next = right;
    }
    if (!plus || !leaf) node.keys.pop();
    splits.push(key);
    return { key, right };
  }
  for (const { op, value } of operations) {
    let node = root;
    let exists = false;
    while (node?.keys.length) {
      step(['inspectPage', node.keys.join(' · ')], 0, node.keys[0]);
      const leaf = node.children.length === 0;
      if ((!plus || leaf) && node.keys.includes(value)) {
        exists = true;
        break;
      }
      node = node.children[position(node, value)] ?? null;
    }
    if (op === 'add' && !exists) {
      const splits = [];
      const sibling = insert(root, value, splits);
      if (sibling) root = { keys: [sibling.key], children: [root, sibling.right] };
      values.add(value);
      step(['treeAdd', value], 1, value, 'swap');
      for (const key of splits) step(['splitPage', key], 2, key, 'swap');
    } else if (op === 'find') {
      step([exists ? 'trieFound' : 'notFound', value], 3, exists ? value : undefined, 'fixed');
    } else {
      step(['duplicate', value], 3, value);
    }
  }
  step(['size', values.size], 3, undefined, 'done');
  const leafOrder = [];
  if (plus) {
    let leaf = root;
    while (leaf.children.length) leaf = leaf.children[0];
    for (; leaf; leaf = leaf.next) leafOrder.push(...leaf.keys);
  }
  return { frames, result: { keys: [...values].sort((a, b) => a - b), root: snapshot(root), leafOrder } };
}

export function hullTrace(points) {
  const sorted = [...new Map(points.map(point => [point.join(','), point])).values()]
    .sort(([x, y], [u, v]) => x - u || y - v);
  const { frames, push } = trace('points', { points: sorted, path: [] });
  const turn = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
  function chain(order, other) {
    const path = [];
    for (const point of order) {
      while (path.length > 1 && turn(path.at(-2), path.at(-1), point) <= 0) {
        const removed = path.pop();
        push({ points: sorted, path: other.concat(path), active: removed }, ['hullPop', removed.join(', ')], 1);
      }
      path.push(point);
      push({ points: sorted, path: other.concat(path), active: point }, ['hullAdd', point.join(', ')], 2, 'swap');
    }
    return path;
  }
  const lower = chain(sorted, []);
  const upper = chain(sorted.slice().reverse(), lower.slice(0, -1));
  const result = sorted.length < 2 ? sorted : lower.slice(0, -1).concat(upper.slice(0, -1));
  push({ points: sorted, path: result, closed: true }, ['hullDone', result.length], 3, 'done');
  return { frames, result };
}

export function huffmanTrace(text) {
  const frequencies = new Map();
  for (const letter of text) frequencies.set(letter, (frequencies.get(letter) ?? 0) + 1);
  const { frames, push } = trace('tree', { roots: [], table: [...frequencies] });
  let serial = 0;
  const heap = [];
  const less = (a, b) => a.weight < b.weight || (a.weight === b.weight && a.id < b.id);
  for (const [letter, weight] of frequencies) heapInsert(heap, { letter, weight, id: serial++ }, less);
  function snapshot(node) {
    const label = node.letter === ' ' ? '␣' : node.letter;
    return treeNode(label === undefined ? String(node.weight) : label,
      node.children?.map(snapshot) ?? [], { id: node.id, note: label === undefined ? null : node.weight, bits: true });
  }
  function step(event, line, tone = 'compare', table = [...frequencies]) {
    push({ roots: heap.slice().sort((a, b) => a.weight - b.weight).map(snapshot), table }, event, line, tone);
  }
  step(['frequencies', frequencies.size], 0);
  while (heap.length > 1) {
    const left = heapExtract(heap, less);
    const right = heapExtract(heap, less);
    const parent = { weight: left.weight + right.weight, children: [left, right], id: serial++ };
    heapInsert(heap, parent, less);
    step(['combine', left.weight, right.weight, parent.weight], 2, 'swap');
  }
  const codes = new Map();
  function walk(node, prefix) {
    if (node.letter !== undefined) codes.set(node.letter, prefix || '0');
    else {
      walk(node.children[0], prefix + '0');
      walk(node.children[1], prefix + '1');
    }
  }
  walk(heap[0], '');
  const encoded = [...text].map(letter => codes.get(letter)).join('');
  step(['huffmanDone', encoded.length], 3, 'done', [...codes]);
  return { frames, result: { codes: Object.fromEntries(codes), encoded } };
}

