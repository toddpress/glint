import { define, html } from '../src/index.js';
import { DOCS, NAV_GROUPS, docHref } from './docs.js';
import { renderMarkdown } from './docs-renderer.js';

define('glint-counter-demo', ctx => {
  const count = ctx.state.signal(0);
  return html`<div class="demo-counter">
    <button type="button" aria-label="Decrease count" @click=${() => count(count() - 1)}>−</button>
    <span>Clicked <strong>${count}</strong> times</span>
    <button type="button" aria-label="Increase count" @click=${() => count(count() + 1)}>+</button>
  </div>`;
});

define('glint-list-demo', ctx => {
  const items = ctx.state.signal([{ id: 1, label: 'A stable row' }, { id: 2, label: 'Another row' }]);
  const nextId = ctx.state.signal(3);
  const add = () => {
    const id = nextId();
    items([...items(), { id, label: 'New row ' + id }]);
    nextId(id + 1);
  };
  return html`<div class="demo-list">
    <button class="demo-add" type="button" @click=${add}>Add a row</button>
    <ul>${() => items().map(item => html`<li key=${item.id}>
      <span>${item.label}</span>
      <button type="button" aria-label="Remove ${item.label}" @click=${() => items(items().filter(row => row.id !== item.id))}>×</button>
    </li>`)}</ul>
  </div>`;
});

define('glint-conditional-demo', ctx => {
  const signedIn = ctx.state.signal(false);
  return html`<div class="demo-conditional">${() => signedIn()
    ? html`<p class="demo-user">Signed in as <strong>Ada</strong> <button type="button" @click=${() => signedIn(false)}>Sign out</button></p>`
    : html`<p class="demo-user">You are signed out. <button type="button" @click=${() => signedIn(true)}>Sign in</button></p>`}</div>`;
});

const EXAMPLES = [
  {
    id: 'state',
    title: 'State & events',
    description: 'A signal is a value. Read it, write it, that’s it.',
    code: [
      'import { define, html } from "glint";',
      '',
      'define("counter-button", (ctx) => {',
      '  const count = ctx.state.signal(0);',
      '',
      '  return html`',
      '    <button @click=${() => count(count() + 1)}>',
      '      Clicked ${count} times',
      '    </button>',
      '  `;',
      '});',
    ].join('\n'),
    demo: () => html`<glint-counter-demo></glint-counter-demo>`,
  },
  {
    id: 'lists',
    title: 'Lists',
    description: 'A function in a template is a reactive hole. It updates when its signals do.',
    code: [
      'import { define, html } from "glint";',
      '',
      'define("user-list", (ctx) => {',
      '  const users = ctx.state.signal([]);',
      '',
      '  return html`',
      '    <ul>',
      '      ${() => users().map(user => html`',
      '        <li key=${user.id}>${user.name}</li>',
      '      `)}',
      '    </ul>',
      '  `;',
      '});',
    ].join('\n'),
    demo: () => html`<glint-list-demo></glint-list-demo>`,
  },
  {
    id: 'conditionals',
    title: 'Conditionals',
    description: 'Return one template or another. Glint swaps the DOM and disposes the old branch.',
    code: [
      'import { define, html } from "glint";',
      '',
      'define("session-badge", (ctx) => {',
      '  const user = ctx.state.signal(null);',
      '',
      '  return html`',
      '    ${() => user()',
      '      ? html`<user-menu .user=${user}></user-menu>`',
      '      : html`<sign-in></sign-in>`}',
      '  `;',
      '});',
    ].join('\n'),
    demo: () => html`<glint-conditional-demo></glint-conditional-demo>`,
  },
];

const FEATURES = [
  ['COMPONENTS', 'Native custom elements. Work in any framework, or none.'],
  ['REACTIVITY', 'Fine-grained signals. The DOM updates only the bindings that depend on the changed value.'],
  ['TEMPLATES', 'Tagged template literals. No JSX. No transpilation step.'],
  ['STYLING', 'Light DOM by default, so your CSS still works. Opt into Shadow DOM when you want isolation.'],
  ['LIFECYCLE', 'Hook into connection and disconnection when you need to. Just the platform-shaped moments that matter.'],
  ['FOOTPRINT', '~4 KB min+gzip. No runtime config. No plugin ecosystem to learn before you can render a button.'],
];

function renderExample(example, index) {
  return html`<article class="example-card" key=${example.id}>
    <div class="example-copy">
      <div class="example-title"><span>${String(index + 1).padStart(2, '0')}</span><h3>${example.title}</h3></div>
      <p>${example.description}</p>
      ${example.demo()}
    </div>
    <pre><code>${example.code}</code></pre>
  </article>`;
}

define('glint-doc-page', ctx => {
  const slug = ctx.props.slug || 'introduction';
  const page = DOCS.find(candidate => candidate.file === slug) ?? DOCS[0];
  const content = ctx.state.signal('');
  const error = ctx.state.signal('');
  let request;

  ctx.connected(() => {
    request = new AbortController();
    fetch('/content/' + page.file + '.md', { signal: request.signal })
      .then(response => {
        if (!response.ok) throw new Error('Could not load this page (' + response.status + ').');
        return response.text();
      })
      .then(markdown => content(markdown))
      .catch(reason => {
        if (!request.signal.aborted) error(reason.message || 'Could not load this page.');
      });
  });
  ctx.disconnected(() => request?.abort());

  const pageIndex = DOCS.findIndex(candidate => candidate.file === page.file);
  const previous = DOCS[pageIndex - 1];
  const next = DOCS[pageIndex + 1];

  return html`<article class="doc-page">
    <header class="doc-heading">
      <p class="eyebrow">${page.group}</p>
      <h1>${page.title}</h1>
      <p class="doc-summary">${page.summary}</p>
    </header>
    <div class="doc-copy">${() => content()
      ? renderMarkdown(content(), html)
      : error()
        ? html`<p class="load-error">${error()}</p>`
        : html`<p class="loading-copy">Loading the page…</p>`}</div>
    <nav class="doc-pagination" aria-label="Documentation pages">
      ${previous ? html`<a href=${docHref(previous)}><span>PREVIOUS</span><strong>← ${previous.title}</strong></a>` : html`<span></span>`}
      ${next ? html`<a class="next-page" href=${docHref(next)}><span>NEXT</span><strong>${next.title} →</strong></a>` : html`<span></span>`}
    </nav>
  </article>`;
});

define('glint-site', ctx => {
  const isDocs = location.pathname === '/docs' || location.pathname.startsWith('/docs/');
  const route = location.pathname.replace(/^\/docs\/?/, '').replace(/\/$/, '');
  const page = DOCS.find(candidate => candidate.slug === route) ?? DOCS[0];
  const searchOpen = ctx.state.signal(false);
  const searchTerm = ctx.state.signal('');
  const activeResult = ctx.state.signal(0);
  const searchInput = ctx.ref();

  document.title = isDocs
    ? 'Glint — ' + page.title
    : 'Glint — Web Components. Signals. No bullshit.';

  const openSearch = () => {
    searchTerm('');
    activeResult(0);
    searchOpen(true);
    queueMicrotask(() => searchInput.current?.focus());
  };
  const onKeydown = event => {
    if (searchOpen()) {
      if (event.key === 'Escape') { searchOpen(false); return; }
      const results = searchResults();
      if (!results.length) return;
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault();
        const direction = event.key === 'ArrowDown' ? 1 : -1;
        activeResult((activeResult() + direction + results.length) % results.length);
        return;
      }
      if (event.key === 'Enter' && results.length) {
        event.preventDefault();
        location.href = docHref(results[activeResult()]);
        return;
      }
    }
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      openSearch();
    } else if (event.key === 'Escape') {
      searchOpen(false);
    }
  };
  ctx.connected(() => window.addEventListener('keydown', onKeydown));
  ctx.disconnected(() => window.removeEventListener('keydown', onKeydown));

  const searchResults = () => {
    const query = searchTerm().trim().toLowerCase();
    return DOCS.filter(candidate =>
      !query || (candidate.title + ' ' + candidate.group + ' ' + candidate.summary + ' ' + candidate.keywords).toLowerCase().includes(query)
    ).slice(0, 9);
  };

  const navigation = () => NAV_GROUPS.map(group => html`<section class="nav-section" key=${group.name}>
    <p class="nav-label">${group.name}</p>
    <ul>${group.pages.map(item => html`<li key=${item.file}>
      <a href=${docHref(item)} class=${page.file === item.file && isDocs ? 'active' : ''} aria-current=${page.file === item.file && isDocs ? 'page' : null}>${item.title}</a>
    </li>`)}</ul>
  </section>`);

  return html`<div class="site-shell">
    <header class="topbar">
      <a class="wordmark" href="/" aria-label="Glint home"><span class="diamond" aria-hidden="true"></span><span>glint</span><small>v0.1 · experimental</small></a>
      <div class="topbar-links">
        <button class="search-trigger" type="button" @click=${openSearch}><span>Search docs</span><kbd>⌘K</kbd></button>
        <a href="/docs">Docs</a>
        <a href="https://github.com/toddpress/glint" target="_blank" rel="noopener">GitHub <span aria-hidden="true">↗</span></a>
        <a class="playground-link" href="/#playground" aria-disabled="true">Playground <small>SOON</small></a>
      </div>
    </header>

    ${isDocs ? html`<div class="docs-layout">
      <aside class="docs-sidebar" aria-label="Documentation navigation">${navigation()}</aside>
      <main class="docs-main"><glint-doc-page slug=${page.file}></glint-doc-page></main>
    </div>` : html`<main class="home">
      <section class="hero">
        <p class="hero-eyebrow"><span></span>A runtime for native Web Components</p>
        <h1 class="hero-word">Glint</h1>
        <h2>Web Components.<br>Signals.<br><em>No bullshit.</em></h2>
        <p class="hero-summary">Small. No build step. No JSX. No virtual DOM. Native custom elements. Signal-driven updates. Explicit ownership.</p>
        <div class="hero-actions">
          <a class="button button-dark" href="/docs/quick-start">Read the docs <span>→</span></a>
          <a class="button button-light" href="https://github.com/toddpress/glint" target="_blank" rel="noopener">View on GitHub <span>↗</span></a>
        </div>
      </section>

      <section class="examples-section" id="playground">
        <div class="section-intro">
          <p class="eyebrow">A SMALL SURFACE AREA</p>
          <h2>Most of Glint,<br>on one screen.</h2>
          <p>Three components. Real code you could paste into a page today. If you've written a component before, you'll recognize the model.</p>
        </div>
        <div class="example-list">${EXAMPLES.map(renderExample)}</div>
      </section>

      <section class="box-section">
        <div class="section-intro">
          <p class="eyebrow">THE RUNTIME</p>
          <h2>What's in the box.</h2>
          <p>The full API fits in a paragraph. The full mental model fits in an afternoon.</p>
        </div>
        <div class="box-copy">
          <p><code>define</code> registers a real custom element. You get a <code>ctx</code> with state, props, refs, lifecycle hooks, and the host element — and a place to return a template.</p>
          <p><code>ctx.state.signal</code> and <code>ctx.state.computed</code> are the whole reactivity story. Read with <code>count()</code>, write with <code>count(next)</code>. When a signal changes, Glint updates only the bindings that depend on it.</p>
          <p><code>html</code> is a tagged template literal. Write templates with JavaScript, not JSX. The browser owns the DOM, Glint owns the bindings, and there is no compilation step between source and production.</p>
          <p>Explicit ownership. Deterministic cleanup. Effects, event listeners, refs, conditional branches, list items, and reactive bindings belong to the component that created them. When it leaves the page, Glint disposes what it owns.</p>
        </div>
      </section>

      <section class="features-section">
        <div class="section-intro">
          <p class="eyebrow">BUILT FOR THE BROWSER</p>
          <h2>Built for the browser<br>you already have.</h2>
        </div>
        <dl class="feature-grid">${FEATURES.map(([label, description]) => html`<div class="feature" key=${label}>
          <dt>${label}</dt><dd>${description}</dd>
        </div>`)}</dl>
      </section>

      <section class="closing-section">
        <p>You already know JavaScript.<br>You already know the DOM.</p>
        <h2>Glint tries hard not to invent anything else.</h2>
        <div class="hero-actions">
          <a class="button button-dark" href="/docs/quick-start">Quick start <span>→</span></a>
          <a class="text-link" href="/docs">Browse the docs</a>
        </div>
      </section>
    </main>`}

    <footer class="site-footer">
      <a class="wordmark" href="/"><span class="diamond" aria-hidden="true"></span><span>glint</span></a>
      <div><a href="/docs">Docs</a><a href="https://github.com/toddpress/glint" target="_blank" rel="noopener">GitHub</a></div>
      <p>MIT · v0.1 · experimental</p>
    </footer>

    ${() => searchOpen() ? html`<div class="search-scrim" role="presentation" @click=${event => event.target === event.currentTarget && searchOpen(false)}>
      <section class="search-dialog" role="dialog" aria-modal="true" aria-label="Search documentation" @click=${event => event.stopPropagation()}>
          <label class="search-field"><span aria-hidden="true">⌕</span><input ${searchInput} type="search" placeholder="Search the docs…" .value=${searchTerm} @input=${event => { searchTerm(event.currentTarget.value); activeResult(0); }}><kbd>ESC</kbd></label>
        <p class="search-caption">DOCUMENTATION</p>
        <ul class="search-results">${() => searchResults().map((item, index) => html`<li key=${item.file}>
          <a href=${docHref(item)} class=${index === activeResult() ? 'selected' : ''} @mouseenter=${() => activeResult(index)} @click=${() => searchOpen(false)}>
            <small>${item.group}</small><strong>${item.title}</strong><span>${item.summary}</span><kbd>${index === 0 ? '↵' : ''}</kbd>
          </a>
        </li>`)}</ul>
        ${() => searchResults().length ? null : html`<p class="no-results">No pages match that search.</p>`}
        <p class="search-help">↑↓ navigate <span>·</span> ↵ open <span>·</span> esc close</p>
      </section>
    </div>` : null}
  </div>`;
});
