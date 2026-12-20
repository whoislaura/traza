import { graphTrace, searchTrace, sortTrace } from './algorithms.mjs';
import { binaryTreeTrace, heapTrace, huffmanTrace, hullTrace, linearTrace, multiwayTrace, trieTrace } from './structures.mjs';

const arrayExample = '64, 32, 85, 47, 72, 24, 93, 55';
const treeExample = '+ 40\n+ 20\n+ 10\n+ 60\n+ 50\n+ 70\n+ 30\n? 50';
const graphBase = { nodes: 'A, B, C, D, E, F', edges: 'A B\nA C\nB D\nB E\nC E\nD F\nE F', source: 'A', directed: false };
const weighted = 'A B 4\nA C 2\nB C 1\nB D 5\nC D 8\nC E 10\nD E 2\nD F 6\nE F 3';

export const mstIds = new Set(['prim', 'kruskal', 'boruvka']);
export const weightedIds = new Set(['dijkstra', ...mstIds]);
const directedIds = new Set(['dfs', 'bfs', 'dijkstra', 'hamiltonian-cycle']);
const sequenceIds = new Set(['linked-list', 'doubly-linked-list', 'circular-queue']);

export function example(item) {
  if (item.group === 'sort') return { values: arrayExample };
  if (item.group === 'search') return { values: arrayExample, target: '72' };
  if (item.group === 'graph') {
    return { ...graphBase,
      edges: weightedIds.has(item.id) ? weighted
        : ['eulerian-cycle', 'hamiltonian-cycle'].includes(item.id) ? 'A B\nB C\nC D\nD E\nE F\nF A'
          : graphBase.edges,
      directed: item.id === 'topological-sort',
    };
  }
  switch (item.id) {
    case 'linked-list':
    case 'doubly-linked-list':
      return { operations: '+ 12\n+ 24\n+ 8\n+ 34\n? 12\n-' };
    case 'binary-heap':
      return { operations: '+ 44\n+ 12\n+ 30\n+ 8\n+ 27\n+ 19\n-' };
    case 'circular-queue':
      return { operations: '+ 12\n+ 24\n+ 8\n+ 34\n-\n-\n+ 19\n+ 25\n+ 42\n+ 7\n+ 18' };
    case 'binary-search-tree':
      return { operations: treeExample + '\n- 40' };
    case 'trie':
      return { operations: '+ sol\n+ solo\n+ sola\n+ sal\n? solo\n? son' };
    case 'convex-hull':
      return { points: '10 24\n22 72\n35 44\n50 89\n63 24\n72 60\n92 36\n83 79\n36 15' };
    case 'huffman':
      return { text: 'BANANA BANDANA' };
    default:
      return { operations: treeExample };
  }
}

function message(key, ...args) {
  throw { key, args };
}
function tokens(text) {
  return text.trim().split(/[\s,;]+/u).filter(Boolean);
}
function integer(value) {
  return /^\d{1,3}$/.test(value);
}
function rows(text) {
  return text.trim().split(/[;\n]+/u).map(line => line.trim()).filter(Boolean);
}

function readGraph(item, raw) {
  const nodes = tokens(raw.nodes.toUpperCase());
  const max = item.id === 'hamiltonian-cycle' ? 7 : 9;
  if (nodes.length < 2 || nodes.length > max || new Set(nodes).size !== nodes.length
    || nodes.some(node => !/^[A-Z0-9]{1,3}$/.test(node))) message('errorNodes', max);
  const directed = item.id === 'topological-sort' || (directedIds.has(item.id) && raw.directed);
  const source = raw.source.trim().toUpperCase();
  const start = needsSource(item) ? source : nodes[0];
  if (!nodes.includes(start)) message('errorSource');
  const lines = rows(raw.edges.toUpperCase());
  if (lines.length > 28) message('errorEdgeCount');
  const used = new Set();
  const edges = lines.map((line, index) => {
    const [a, b, weight, ...extra] = tokens(line);
    const hasWeights = weightedIds.has(item.id);
    if (!nodes.includes(a) || !nodes.includes(b) || a === b || extra.length
      || (hasWeights ? !integer(weight) : weight !== undefined)) message('errorEdge', index + 1);
    const key = (directed ? [a, b] : [a, b].sort()).join(' ');
    if (used.has(key)) message('errorDuplicateEdge', index + 1);
    used.add(key);
    return { a, b, weight: hasWeights ? Number(weight) : 1 };
  });
  return { nodes, edges, start, directed, weighted: weightedIds.has(item.id) };
}

function readOperations(item, raw) {
  const lines = rows(raw.operations);
  if (lines.length < 1 || lines.length > 18) message('errorOperations');
  return lines.map((line, index) => {
    const [, symbol, input] = /^([+?\-~])\s*(.*?)\s*$/u.exec(line.replace(/^−/u, '-')) ?? [];
    const value = input?.trim();
    const word = item.id === 'trie';
    const plainRemove = sequenceIds.has(item.id) || item.id === 'binary-heap';
    const removal = symbol === '-' && plainRemove ? !value
      : symbol === '-' && item.id === 'binary-search-tree' && integer(value);
    const search = (symbol === '?' && !['binary-heap', 'circular-queue'].includes(item.id))
      || (symbol === '~' && item.id === 'doubly-linked-list');
    const expectsValue = symbol === '+' || search;
    const validValue = word ? /^\p{L}{1,8}$/u.test(value) : integer(value);
    if (!(removal || (expectsValue && validValue))) message('errorOperation', index + 1);
    const op = { '+': 'add', '?': 'find', '-': 'remove', '~': 'back' }[symbol];
    return { op, value: word ? value.toLowerCase() : Number(value) };
  });
}

export function needsSource(item) {
  return ['bfs', 'dfs', 'dijkstra', 'prim', 'hamiltonian-cycle', 'eulerian-cycle'].includes(item.id);
}

export function fields(item) {
  const { group, id } = item;
  if (group === 'sort' || group === 'search') return [ ['values', 'text', group === 'search' && id !== 'linear-search' ? 'sortedHelp' : 'valuesHelp'],
    ...(group === 'search' ? [['target', 'number', null]] : []) ];
  if (group === 'graph') return [
    ['nodes', 'text', 'nodesHelp'],
    ['edges', 'textarea', weightedIds.has(id) ? 'weightedHelp' : 'edgesHelp'],
    ...(needsSource(item) ? [['source', 'text', null]] : []),
    ...(directedIds.has(id) ? [['directed', 'checkbox', null]] : []),
  ];
  if (id === 'convex-hull') return [['points', 'textarea', 'pointsHelp']];
  if (id === 'huffman') return [['text', 'textarea', 'textHelp']];
  const help = {
    'binary-heap': 'queueHelp', 'circular-queue': 'queueHelp', linked: 'linkedHelp',
    'doubly-linked-list': 'doublyHelp', 'binary-search-tree': 'bstHelp', trie: 'trieHelp',
  };
  return [['operations', 'textarea', id === 'linked-list' ? help.linked : help[id] ?? 'operationsHelp']];
}

export function run(item, raw) {
  const { group, id } = item;
  if (group === 'sort' || group === 'search') {
    const parts = tokens(raw.values);
    if (parts.length < 2 || parts.length > 14 || parts.some(part => !integer(part))) message('errorValues');
    const values = parts.map(Number);
    if (group === 'sort') return sortTrace(id, values);
    if (!integer(raw.target.trim())) message('errorTarget');
    return searchTrace(id, values, Number(raw.target));
  }
  if (group === 'graph') return graphTrace(id, readGraph(item, raw));
  if (id === 'convex-hull') {
    const coordinates = rows(raw.points);
    if (coordinates.length < 3 || coordinates.length > 18) message('errorPoints');
    const points = coordinates.map((line, index) => {
      const parts = tokens(line);
      if (parts.length !== 2 || parts.some(part => !integer(part) || Number(part) > 100)) message('errorPoint', index + 1);
      return parts.map(Number);
    });
    if (new Set(points.map(point => point.join(','))).size < 3) message('errorPoints');
    return hullTrace(points);
  }
  if (id === 'huffman') {
    const chars = [...raw.text];
    if (chars.length < 1 || chars.length > 48 || new Set(chars).size > 10
      || /[\p{C}\n\r\t]/u.test(raw.text)) message('errorText');
    return huffmanTrace(raw.text);
  }
  const operations = readOperations(item, raw);
  if (sequenceIds.has(id)) return linearTrace(id, operations);
  if (id === 'binary-heap') return heapTrace(operations);
  if (id === 'trie') return trieTrace(operations);
  if (id === 'b-tree' || id === 'b-plus-tree') return multiwayTrace(id, operations);
  return binaryTreeTrace(id, operations);
}

