import { articles } from './src/articles.mjs';
import { byId, catalog, comparisons, groups } from './src/catalog.mjs';
import { example, fields, mstIds, run } from './src/inputs.mjs';
import { translator } from './src/language.mjs';
import { escapeText as h, paintPlot } from './src/plots.mjs';

const main = document.querySelector('#main');
const header = document.querySelector('#header');
const footer = document.querySelector('#footer');
const skip = document.querySelector('#skip');
const announcer = document.querySelector('#announcer');
const systemTheme = matchMedia('(prefers-color-scheme: dark)');
const icons = {
  brand: 'M4 19l2-5m4 5 4-10m2 10 6-15',
  arrow: 'M4 12h15m-6-6 6 6-6 6',
  back: 'M20 12H5m6 6-6-6 6-6',
  search: 'm21 21-4.8-4.8M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0Z',
  play: 'm8 5 12 7-12 7Z',
  pause: 'M9 5v14m6-14v14',
  step: 'm5 6 10 6-10 6ZM19 6v12',
  prev: 'm19 6-10 6 10 6ZM5 6v12',
  reset: 'M4 11a8 8 0 1 1 1.5 5.5M4 5v6h6',
  chevron: 'm6 9 6 6 6-6',
  edit: 'm4 16-1 5 5-1L20 8l-4-4ZM14 6l4 4',
  shuffle: 'M3 6h3c4 0 7 12 12 12h3m-4-4 4 4-4 4M3 18h3c1.7 0 3.2-2 4.8-4.5M13 9.5C14.5 7.5 16 6 18 6h3m-4-4 4 4-4 4',
  moon: 'M20.9 13.3A9 9 0 0 1 10.7 3.1 9 9 0 1 0 20.9 13.3Z',
  sun: 'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5m-3 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z',
};

function icon(name) {
  return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"'
    + ' stroke-linejoin="round" aria-hidden="true"><path d="' + icons[name] + '"/></svg>';
}

function stored(key) {
  try { return localStorage.getItem('traza-' + key); }
  catch { return null; }
}
function remember(key, value) {
  try { localStorage.setItem('traza-' + key, value); }
  catch { /* Preferences are optional when storage is unavailable. */ }
}

let lang = stored('language') === 'en' ? 'en' : 'es';
let theme = stored('theme');
let t = translator(lang);
let languageIndex = lang === 'en' ? 1 : 0;
let currentRoute;
let session;
let playing = false;
let timer;
let position = 0;
let speed = 1;
let previewPosition = 0;
let previewRun = run(byId['bubble-sort'], example(byId['bubble-sort']));
const filter = { group: 'all', search: '', mst: false };
const pick = array => array[languageIndex];
const lessonLink = item => '#/learn/' + item.id;
const heading = (type, title) => '<' + type + '>' + h(title) + '</' + type + '>';

function brand() {
  return '<a class="brand" href="#/" aria-label="Traza"><span class="brand-mark">' + icon('brand')
    + '</span><span translate="no">Traza<span class="brand-dot">.</span></span></a>';
}
function setTheme() {
  const active = theme === 'light' || theme === 'dark' ? theme : systemTheme.matches ? 'dark' : 'light';
  document.documentElement.dataset.theme = active;
  document.querySelector('meta[name="theme-color"]').content = getComputedStyle(document.documentElement).getPropertyValue('--page').trim();
  const control = document.querySelector('#theme');
  if (control) {
    const title = t(active === 'dark' ? 'light' : 'dark');
    control.innerHTML = icon(active === 'dark' ? 'sun' : 'moon');
    control.setAttribute('aria-label', title);
    control.title = title;
  }
}
function layout() {
  const tab = currentRoute.type === 'learn' ? 'catalog' : currentRoute.type === 'compare' ? 'comparisons'
    : currentRoute.type === 'article' ? 'articles' : currentRoute.type;
  const nav = ['home', 'catalog', 'comparisons', 'articles', 'about'].map(id => '<a href="#/' + (id === 'home' ? '' : id)
    + '"' + (id === tab ? ' aria-current="page"' : '') + '>' + h(t(id)) + '</a>').join('');
  header.innerHTML = '<div class="site-width header-content">' + brand() + '<nav class="site-nav" aria-label="'
    + h(t('nav')) + '">' + nav + '</nav><div class="preferences">'
    + '<label class="sr-only" for="lang">' + h(t('language')) + '</label>'
    + '<select id="lang" class="language-picker"><option lang="es" value="es">ES</option><option lang="en" value="en">EN</option></select>'
    + '<button id="theme" class="icon-button" type="button"></button></div></div>';
  skip.textContent = t('skip');
  footer.innerHTML = '<div class="site-width footer-content">' + brand() + '<p>' + h(t('byline'))
    + '</p><a href="#/about">' + h(t('about')) + '</a></div>';
  const changeLanguage = document.querySelector('#lang');
  changeLanguage.value = lang;
  changeLanguage.addEventListener('change', () => {
    if (session && ['learn', 'compare'].includes(currentRoute.type)) session.draft = readForm();
    lang = changeLanguage.value;
    remember('language', lang);
    render(false);
    document.querySelector('#lang').focus();
  });
  document.querySelector('#theme').addEventListener('click', () => {
    theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    remember('theme', theme);
    setTheme();
  });
  setTheme();
}

function route() {
  const hash = location.hash.replace(/^#\/?/, '');
  const [name, id] = hash.split('/');
  const type = name || 'home';
  if (type === 'learn' && byId[id]) return { type, item: byId[id], key: hash };
  if (type === 'compare') {
    const comparison = comparisons.find(entry => entry.id === id);
    if (comparison) return { type, comparison, key: hash };
  }
  if (type === 'article') {
    const article = articles.find(entry => entry.id === id);
    if (article) return { type, article, key: hash };
  }
  if (['home', 'catalog', 'comparisons', 'articles', 'about'].includes(type) && id === undefined) return { type, key: hash };
  return { type: 'missing', key: hash };
}

function groupTitle(id) {
  const group = groups.find(([key]) => key === id);
  return group[languageIndex + 1];
}
function levelTitle(level) {
  return t('levels').split(',')[level];
}
function badge(item) {
  return item.time.length > 1 ? item.time[1].replace('*', '') : item.time[0];
}
const symbols = {
  sort: 'M3 20V11m6 9V4m6 16V8m6 12V2',
  search: icons.search,
  graph: 'M4 6l16 2-9 12zM2 4h4v4H2zM18 6h4v4h-4zM9 18h4v4H9z',
  structures: 'M2 6h20v12H2zM9 6v12m6-12v12',
  trees: 'M10 3h4v4h-4zM3 17h4v4H3zM17 17h4v4h-4zM12 7v5M5 17v-5h14v5',
  other: 'M3 10l6-7 11 3 1 10-8 5-9-3z',
};
function catalogRows(items) {
  return groups.map(([group]) => {
    const rows = items.filter(item => item.group === group);
    if (!rows.length) return '';
    const symbol = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="' + symbols[group] + '"/></svg>';
    return '<section class="family"><h3>' + symbol + h(groupTitle(group)) + '</h3>'
      + rows.map(item => '<a class="catalog-card" href="' + lessonLink(item) + '">'
        + '<strong>' + h(pick(item.title)) + '</strong><span class="formula">' + h(badge(item)) + '</span>'
        + '<span class="description">' + h(pick(item.description)) + '</span>'
        + '<span class="level">' + h(levelTitle(item.level)) + '</span>' + icon('arrow') + '</a>').join('')
      + '</section>';
  }).join('');
}
function comparisonSection() {
  return '<section class="comparison-section" aria-labelledby="compare-heading"><h2 id="compare-heading">'
    + h(t('comparisons')) + '</h2><p class="section-note">' + h(t('comparisonText')) + '</p><div class="comparison-grid">'
    + comparisons.map(entry => '<a class="comparison-card" href="#/compare/' + entry.id + '"><div><h3>' + h(pick(entry.title))
      + '</h3><p>' + h(pick(entry.description)) + '</p></div>' + icon('arrow') + '</a>').join('')
    + '</div></section>';
}
function catalogSection() {
  const pills = [['all', t('all')], ...groups.map(([name]) => [name, groupTitle(name)])].map(([id, title]) =>
    '<button class="filter-button" type="button" data-filter="' + id + '" aria-pressed="' + (filter.group === id) + '">'
      + h(title) + '</button>').join('');
  return '<section class="catalog-section" aria-labelledby="catalog-heading"><div class="section-heading">'
    + '<div><h2 id="catalog-heading">' + h(t('catalog')) + '</h2><p class="section-note">' + h(t('catalogText')) + '</p></div>'
    + '<label class="search-box">' + icon('search') + '<span class="sr-only">' + h(t('find')) + '</span>'
    + '<input type="search" name="search" id="catalog-search" autocomplete="off" value="' + h(filter.search)
    + '" placeholder="' + h(t('findHelp')) + '"></label></div><div class="filters" role="group" aria-label="' + h(t('family'))
    + '">' + pills + '</div><label class="mst-filter" id="mst-filter"><input type="checkbox" id="mst-only"'
    + (filter.mst ? ' checked' : '') + '> ' + h(t('subgraphs')) + '</label><p class="catalog-count" id="catalog-count" role="status"></p>'
    + '<div class="catalog-grid" id="catalog-grid"></div></section>';
}
function matchable(value) {
  return value.normalize('NFD').replace(/\p{Mark}/gu, '').toLowerCase();
}
const aliases = {
  'bubble-sort': 'ordenamiento de burbuja',
  'quick-sort': 'ordenamiento rápido',
  'merge-sort': 'ordenamiento por mezcla fusión',
  'heap-sort': 'ordenamiento por montículo',
  bfs: 'búsqueda en amplitud búsqueda en anchura',
  dfs: 'búsqueda en profundidad',
};
function updateCatalog() {
  const query = matchable(filter.search.trim());
  const visible = catalog.filter(item => (filter.group === 'all' || item.group === filter.group)
    && !(filter.group === 'graph' && filter.mst && !mstIds.has(item.id))
    && (!query || matchable([aliases[item.id], ...item.title, ...item.time, item.space, groupTitle(item.group), levelTitle(item.level)].join(' ')).includes(query)));
  document.querySelector('#catalog-count').textContent = t('counts', visible.length);
  document.querySelector('#catalog-grid').innerHTML = visible.length
    ? catalogRows(visible)
    : '<div class="empty-results"><p>' + h(t('noResults')) + '</p><button class="button secondary" type="button" id="clear">'
      + h(t('clear')) + '</button></div>';
  document.querySelector('#clear')?.addEventListener('click', () => {
    filter.search = '';
    const input = document.querySelector('#catalog-search');
    input.value = '';
    updateCatalog();
    input.focus();
  });
  document.querySelector('#mst-filter').hidden = filter.group !== 'graph';
}
function bindCatalog() {
  document.querySelector('#catalog-search').addEventListener('input', event => {
    filter.search = event.target.value;
    updateCatalog();
  });
  document.querySelector('#mst-only').addEventListener('change', event => {
    filter.mst = event.target.checked;
    updateCatalog();
  });
  for (const button of document.querySelectorAll('[data-filter]')) {
    button.addEventListener('click', () => {
      filter.group = button.dataset.filter;
      for (const choice of document.querySelectorAll('[data-filter]')) {
        choice.setAttribute('aria-pressed', String(choice === button));
      }
      updateCatalog();
    });
  }
  updateCatalog();
}

function renderHome(isCatalog) {
  const hero = isCatalog ? '<div class="page-heading"><h1>' + h(t('catalog')) + '</h1></div>'
    : '<section class="home-hero" aria-labelledby="hero-title"><div class="hero-copy"><h1 id="hero-title">'
    + (lang === 'es' ? 'Algoritmos <em>paso a paso.</em>' : 'Algorithms <em>step by step.</em>')
    + '</h1><p>' + h(t('heroText')) + '</p><a class="button primary hero-cta" href="#/catalog">'
    + h(t('heroAction')) + icon('arrow') + '</a></div><div class="hero-demo">'
    + '<div class="demo-header"><h2><a href="#/learn/bubble-sort">Bubble Sort' + icon('arrow') + '</a></h2>'
    + '<span class="preview-step" id="preview-step"></span></div>'
    + '<div class="preview-plot" id="preview-plot"></div>'
    + '<div class="demo-controls"><p class="preview-event" id="preview-event"></p>'
    + '<div class="demo-keys"><button id="preview-prev" class="button" aria-label="' + h(t('prev')) + '">' + icon('prev') + '</button>'
    + '<button id="preview-advance" class="button">' + h(t('step')) + icon('step') + '</button></div></div></div></section>';
  main.innerHTML = '<div class="site-width site-content">' + hero + catalogSection() + comparisonSection() + '</div>';
  bindCatalog();
  if (!isCatalog) {
    function update() {
      const frame = previewRun.frames[previewPosition];
      const plot = document.querySelector('#preview-plot');
      paintPlot(plot, frame, t);
      plot.classList.toggle("ready", !previewPosition);
      if (!previewPosition) {
        for (const bar of [...plot.querySelectorAll('.bar-column')].slice(0, 2)) bar.dataset.state = 'compare';
      }
      document.querySelector('#preview-prev').disabled = !previewPosition;
      document.querySelector('#preview-advance').innerHTML = previewPosition === previewRun.frames.length - 1
        ? h(t('reset')) + icon('reset') : h(t('step')) + icon('step');
      const message = previewPosition ? t(...frame.event)
        : t('previewReady', frame.data.items[0].value, frame.data.items[1].value);
      const feedback = document.querySelector('#preview-event');
      feedback.textContent = previewPosition === 1
        ? (lang === 'es' ? '64 > 32. Hay que intercambiarlos.' : '64 > 32. Swap the pair.') : message;
      if (previewPosition && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
        feedback.animate([{transform:'translateY(4px)',opacity:.5},{transform:'none',opacity:1}],{duration:180,easing:'ease-out'});
      }
      document.querySelector('#preview-step').textContent = t('steps', previewPosition, previewRun.frames.length - 1);
      return feedback.textContent;
    }
    document.querySelector('#preview-prev').addEventListener('click', () => {
      previewPosition = Math.max(0, previewPosition - 1);
      announce(update());
    });
    document.querySelector('#preview-advance').addEventListener('click', () => {
      previewPosition = (previewPosition + 1) % previewRun.frames.length;
      announce(update());
    });
    update();
  }
}

function inputField([key, type, help], raw) {
  const described = help ? ' aria-describedby="' + key + '-help"' : '';
  const code = key === 'operations' || key === 'edges' || key === 'points';
  const textarea = '<textarea id="field-' + key + '" name="' + key + '"' + described
    + ' rows="' + (key === 'text' ? 2 : 5) + '" autocomplete="off" spellcheck="false"'
    + (code ? ' class="code-field"' : '') + '>' + h(raw[key]) + '</textarea>';
  const input = '<input id="field-' + key + '" name="' + key + '" type="text"'
    + (type === 'number' ? ' inputmode="numeric"' : '') + ' autocomplete="off" spellcheck="false"'
    + described + ' value="' + h(raw[key]) + '">';
  if (type === 'checkbox') {
    return '<label class="check-field"><input type="checkbox" name="' + key + '"' + (raw[key] ? ' checked' : '')
      + '> ' + h(t(key)) + '</label>';
  }
  return '<div class="input-field"><label for="field-' + key + '">' + h(t(key)) + '</label>'
    + (type === 'textarea' ? textarea : input)
    + (help ? '<p id="' + key + '-help">' + h(t(help)) + '</p>' : '') + '</div>';
}
function editor() {
  const allFields = fields(session.items[0]).map(field => inputField(field, session.draft ?? session.raw)).join('');
  return '<details class="editor panel" id="editor"' + (session.editorOpen ? ' open' : '') + '><summary>'
    + icon('edit') + '<span>' + h(t('edit')) + '</span>' + icon('chevron') + '</summary><form id="input-form" novalidate>'
    + '<div class="form-fields">' + allFields + '</div><p class="form-error" id="form-error" role="status"></p>'
    + '<div class="form-actions"><button type="submit" class="button primary">' + h(t('apply')) + '</button>'
    + '<button type="button" id="example" class="button secondary">' + h(t('loadExample')) + '</button></div></form></details>';
}
function complexity(item) {
  const time = item.time.length === 3
    ? ['best', 'average', 'worst'].map((name, i) => [t(name), item.time[i]])
    : [[t('measure'), item.time[0]]];
  return '<section class="complexity-panel panel"><h2>' + h(t('complexity')) + '</h2><dl>'
    + [...time, [t('space'), item.space]].map(([name, value]) => '<div><dt>' + h(name) + '</dt><dd class="formula">'
      + h(value) + '</dd></div>').join('') + '</dl><p>' + h(t('complexityNote')) + '</p></section>';
}
function transport() {
  function control(id, name, text, cls = 'secondary') {
    return '<button type="button" id="' + id + '" class="button ' + cls + '"'
      + (text ? '' : ' aria-label="' + h(t(id)) + '" title="' + h(t(id)) + '"') + '>'
      + icon(name) + (text ? '<span>' + h(t(id)) + '</span>' : '') + '</button>';
  }
  return '<section class="transport" aria-label="' + h(t('progress')) + '"><div class="timeline">'
    + '<input type="range" min="0" id="progress" value="0" max="1" aria-label="' + h(t('progress')) + '"><span id="step-count"></span></div>'
    + '<div class="playback">' + control('play', 'play', true, 'primary') + control('prev', 'prev', false) + control('step', 'step', true)
    + control('reset', 'reset', false) + '<label for="speed" class="speed-control"><span>' + h(t('speed'))
    + '</span><select id="speed" name="speed">'
    + [.5, 1, 1.5, 2, 4].map(rate => '<option value="' + rate + '"'
      + (speed === rate ? ' selected' : '') + '>' + new Intl.NumberFormat(lang).format(rate) + '×</option>').join('')
    + '</select></label></div></section>';
}
function tracePanel(item, index) {
  return '<section class="trace-panel panel"><h2>' + h(t('event')) + '</h2><p class="step-event" id="event-' + index
    + '"></p><div id="metrics-' + index + '" class="metric-row"></div><h3>' + h(t('code')) + '</h3>'
    + '<ol class="code-list" id="code-' + index + '">' + pick(item.code).map(line => '<li><code translate="no">'
      + h(line) + '</code></li>').join('') + '</ol></section>';
}
function beginLesson() {
  const items = currentRoute.comparison ? currentRoute.comparison.items.map(id => byId[id]) : [currentRoute.item];
  const raw = example(items[0]);
  session = { key: currentRoute.key, items, raw, results: items.map(item => run(item, raw)), editorOpen: false };
  position = 0;
  stop();
}
function renderLesson() {
  if (session?.key !== currentRoute.key) beginLesson();
  const { items } = session;
  const isComparison = items.length > 1;
  const descriptor = currentRoute.comparison ?? items[0];
  const group = isComparison ? t('comparisons') : groupTitle(items[0].group);
  const extended = isComparison ? ' lesson-comparison' : '';
  const plot = (item, index) => '<section class="plot-block"><div class="plot-heading"><h2>'
    + h(isComparison ? pick(item.title) : t('visualizer')) + '</h2>'
    + (item.group === 'sort' && !isComparison
      ? '<button class="button secondary" id="shuffle" type="button">' + icon('shuffle') + h(t('shuffle')) + '</button>'
      : '<span class="formula">' + h(badge(item)) + '</span>')
    + '</div><div id="plot-' + index + '" class="lesson-plot"></div></section>';
  main.innerHTML = '<div class="site-width site-content lesson-content' + extended + '"><a class="back-link" href="#/' + (isComparison ? 'comparisons' : 'catalog') + '">'
    + icon('back') + h(t(isComparison ? 'comparisons' : 'catalog')) + '</a><div class="page-heading lesson-heading"><div><h1>' + h(pick(descriptor.title))
    + '</h1><p>' + h(pick(descriptor.description)) + '</p></div><span class="group-label">' + h(group)
    + '</span></div><div class="lesson-workspace"><div class="lesson-stage panel"><div class="plot-layout">'
    + items.map(plot).join('') + '</div>' + transport() + '</div>'
    + '<div class="lesson-rail">' + items.map(tracePanel).join('') + '</div>' + editor() + '</div><div class="complexity-grid">'
    + items.map(item => (isComparison ? '<div><h2 class="meta-heading">' + h(pick(item.title)) + '</h2>'
      + complexity(item) + '</div>' : complexity(item))).join('') + '</div></div>';
  bindLesson();
  paint();
}
function maxStep() {
  return Math.max(...session.results.map(result => result.frames.length - 1));
}
function frameAt(index) {
  const frames = session.results[index].frames;
  return frames[Math.min(position, frames.length - 1)];
}
function paint() {
  if (!session || !document.querySelector('#progress')) return;
  const max = maxStep();
  const finished = position === max;
  for (const index of session.items.keys()) {
    const frame = frameAt(index);
    const visual = document.querySelector('#plot-' + index);
    visual.style.setProperty('--travel', Math.min(325, 650 / speed) + 'ms');
    paintPlot(visual, frame, t);
    if (session.items.length > 1 && frame.kind === 'graph') {
      const rail = document.querySelector('#code-' + index).parentElement;
      rail.querySelector('.plot-notes')?.remove();
      rail.append(visual.querySelector('.plot-notes'));
    }
    const event = document.querySelector('#event-' + index);
    event.dataset.tone = frame.tone;
    event.textContent = t(...frame.event);
    for (const [line, code] of [...document.querySelector('#code-' + index).children].entries()) {
      code.classList.toggle('current', line === frame.line);
      if (line === frame.line) code.setAttribute('aria-current', 'step');
      else code.removeAttribute('aria-current');
    }
    const metrics = document.querySelector('#metrics-' + index);
    metrics.innerHTML = frame.kind !== 'bars' ? '' : '<span>' + h(t('comparisonsCount')) + ' <b>'
      + (frame.data.comparisons ?? 0) + '</b></span>' + (session.items[index].group === 'sort'
        ? '<span>' + h(t('movesCount')) + ' <b>' + (frame.data.moves ?? 0) + '</b></span>' : '');
  }
  const progress = document.querySelector('#progress');
  progress.max = max;
  progress.value = position;
  progress.setAttribute('aria-valuetext', t('steps', position, max));
  document.querySelector('#step-count').textContent = t('steps', position, max);
  const play = document.querySelector('#play');
  const playIcon = playing ? 'pause' : finished ? 'reset' : 'play';
  play.innerHTML = icon(playIcon) + '<span>' + h(t(playing ? 'pause' : finished ? 'replay' : 'play')) + '</span>';
  document.querySelector('#prev').setAttribute('aria-disabled', String(position === 0));
  document.querySelector('#step').setAttribute('aria-disabled', String(finished));
}
function announce(text) {
  announcer.textContent = text;
}
function stop() {
  playing = false;
  clearTimeout(timer);
}
function tick(direction, manual) {
  const next = Math.max(0, Math.min(maxStep(), position + direction));
  position = next;
  if (position === maxStep()) stop();
  paint();
  if (manual || !playing) {
    announce(t('steps', position, maxStep()) + '. ' + session.items.map((item, index) =>
      (session.items.length > 1 ? pick(item.title) + ': ' : '') + t(...frameAt(index).event)).join(' '));
  }
}
function schedule() {
  clearTimeout(timer);
  if (!playing) return;
  timer = setTimeout(() => {
    tick(1, false);
    schedule();
  }, 900 / speed);
}
function readForm() {
  const form = document.querySelector('#input-form');
  if (!form) return session.raw;
  return Object.fromEntries(fields(session.items[0]).map(([key, type]) =>
    [key, type === 'checkbox' ? form.elements[key].checked : form.elements[key].value]));
}
const errorFields = {
  errorNodes: 'nodes', errorSource: 'source', errorEdgeCount: 'edges', errorEdge: 'edges',
  errorDuplicateEdge: 'edges', errorOperations: 'operations', errorOperation: 'operations',
  errorValues: 'values', errorTarget: 'target', errorPoints: 'points', errorPoint: 'points', errorText: 'text',
};
function showError(error, focus = false) {
  const form = document.querySelector('#input-form');
  const target = form.elements[errorFields[error.key]];
  form.querySelector('#form-error').textContent = t(error.key ?? 'loadError', ...(error.args ?? []));
  if (target) {
    target.setAttribute('aria-invalid', 'true');
    const help = fields(session.items[0]).find(([key]) => key === target.name)?.[2];
    target.setAttribute('aria-describedby', (help ? target.name + '-help ' : '') + 'form-error');
    if (focus) target.focus();
  }
}
function clearError() {
  const form = document.querySelector('#input-form');
  for (const element of form.querySelectorAll('[aria-invalid]')) {
    element.removeAttribute('aria-invalid');
    const help = fields(session.items[0]).find(([key]) => key === element.name)?.[2];
    if (help) element.setAttribute('aria-describedby', element.name + '-help');
    else element.removeAttribute('aria-describedby');
  }
  form.querySelector('#form-error').textContent = '';
  session.error = null;
}
function replaceInputs(raw) {
  const results = session.items.map(item => run(item, raw));
  session.results = results;
  session.raw = raw;
  session.draft = null;
  position = 0;
  paint();
}
function bindLesson() {
  document.querySelector('#progress').addEventListener('input', event => {
    stop();
    tick(Number(event.target.value) - position, true);
  });
  const editor = document.querySelector('#editor');
  const activeSession = session;
  editor.addEventListener('toggle', () => { activeSession.editorOpen = editor.open; });
  const form = document.querySelector('#input-form');
  if (session.error) showError(session.error);
  form.addEventListener('input', () => {
    if (session.error) clearError();
    if (playing) {
      stop();
      paint();
      announce(t('paused', position));
    }
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    stop();
    clearError();
    try {
      replaceInputs(readForm());
      announce(t('applied'));
    } catch (error) {
      session.error = error;
      showError(error, true);
      paint();
    }
  });
  document.querySelector('#example').addEventListener('click', () => {
    stop();
    clearError();
    const raw = example(session.items[0]);
    for (const [key, type] of fields(session.items[0])) {
      if (type === 'checkbox') form.elements[key].checked = raw[key];
      else form.elements[key].value = raw[key];
    }
    replaceInputs(raw);
    announce(t('exampleLoaded'));
  });
  document.querySelector('#shuffle')?.addEventListener('click', () => {
    stop();
    clearError();
    const values = session.raw.values.trim().split(/[\s,;]+/u);
    const before = values.join();
    for (let i = values.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [values[i], values[j]] = [values[j], values[i]];
    }
    if (values.join() === before) {
      const different = values.findIndex(value => value !== values[0]);
      if (different > 0) [values[0], values[different]] = [values[different], values[0]];
    }
    const raw = { values: values.join(', ') };
    form.elements.values.value = raw.values;
    replaceInputs(raw);
    announce(t('shuffled'));
  });
  document.querySelector('#play').addEventListener('click', () => {
    if (playing) {
      stop();
      paint();
      announce(t('paused', position));
    } else {
      if (position === maxStep()) position = 0;
      playing = true;
      announce(t('playing'));
      if (position === 0) tick(1, false);
      else paint();
      schedule();
    }
  });
  for (const [control, direction] of [['prev', -1], ['step', 1]]) {
    document.querySelector('#' + control).addEventListener('click', event => {
      if (event.currentTarget.getAttribute('aria-disabled') === 'true') return;
      stop();
      tick(direction, true);
    });
  }
  document.querySelector('#reset').addEventListener('click', () => {
    stop();
    position = 0;
    paint();
    announce(t('ready'));
  });
  document.querySelector('#speed').addEventListener('change', event => {
    speed = Number(event.target.value);
    schedule();
  });
}

function renderArticles(article) {
  if (!article) {
    main.innerHTML = '<div class="site-width site-content"><div class="page-heading"><h1>' + h(t('articles'))
      + '</h1><p>' + h(t('articlesIntro')) + '</p></div><div class="article-grid">' + articles.map(entry =>
      '<a class="article-card panel" href="#/article/' + entry.id + '"><div><h2>' + h(pick(entry.title))
      + '</h2><p>' + h(pick(entry.description)) + '</p></div>' + icon('arrow') + '</a>').join('') + '</div></div>';
    return;
  }
  main.innerHTML = '<article class="site-width site-content reading"><a class="back-link" href="#/articles">' + icon('back')
    + h(t('articles')) + '</a><div class="page-heading"><h1>' + h(pick(article.title)) + '</h1><p>'
    + h(pick(article.description)) + '</p></div><div class="reading-body">' + article.sections.map(([title, text]) =>
      '<section>' + heading('h2', pick(title)) + '<p>' + h(pick(text)) + '</p></section>').join('')
    + '<section><h2>' + h(t('related')) + '</h2><ul class="related-links">' + article.links.map(id => '<li><a href="'
      + lessonLink(byId[id]) + '">' + h(pick(byId[id].title)) + '</a></li>').join('') + '</ul></section></div></article>';
}
function renderAbout() {
  main.innerHTML = '<article class="site-width site-content reading"><div class="page-heading"><h1>' + h(t('aboutTitle'))
    + '</h1><p>' + h(t('aboutLead')) + '</p></div><div class="reading-body">'
    + ['aboutUse', 'aboutCosts', 'aboutAccess', 'aboutTech'].map(key =>
      '<section><h2>' + h(t(key)) + '</h2><p>' + h(t(key + 'Text')) + '</p></section>').join('')
    + '<a class="button primary" href="#/catalog">' + h(t('heroAction')) + icon('arrow') + '</a></div></article>';
}
let observer;
function render(navigating) {
  observer?.disconnect();
  const next = route();
  if (next.key !== currentRoute?.key) {
    stop();
    session = null;
  }
  currentRoute = next;
  t = translator(lang);
  languageIndex = lang === 'en' ? 1 : 0;
  document.documentElement.lang = lang;
  document.querySelector('meta[name="description"]').content = t('heroText');
  layout();
  switch (next.type) {
    case 'home':
    case 'catalog':
      renderHome(next.type === 'catalog');
      break;
    case 'learn':
    case 'compare':
      renderLesson();
      break;
    case 'comparisons':
      main.innerHTML = '<div class="site-width site-content comparisons-page"><div class="page-heading"><h1>'
        + h(t('comparisons')) + '</h1></div>' + comparisonSection() + '</div>';
      break;
    case 'articles':
    case 'article':
      renderArticles(next.article);
      break;
    case 'about':
      renderAbout();
      break;
    default:
      main.innerHTML = '<div class="site-width site-content page-heading"><h1>' + h(t('missing'))
        + '</h1><a class="button primary" href="#/catalog">' + h(t('backCatalog')) + '</a></div>';
  }
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) entry.target.classList.add('entered');
        else entry.target.classList.remove('entered');
      }
    });
    main.querySelectorAll('.catalog-grid, .comparison-section, .lesson-workspace').forEach(el => observer.observe(el));
  }
  document.title = (main.querySelector('h1')?.textContent ?? t('heroTitle')) + ' · Traza';
  if (navigating) {
    window.scrollTo(0, 0);
    main.focus({ preventScroll: true });
  }
}

skip.addEventListener('click', event => {
  event.preventDefault();
  main.focus();
});
window.addEventListener('hashchange', () => render(true));
systemTheme.addEventListener('change', setTheme);
render(false);

