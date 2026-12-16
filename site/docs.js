export const DOCS = [
  { file: 'introduction', slug: '', group: 'START', title: 'Introduction', summary: 'Glint in one page. Runtime, signals, templates.', keywords: 'custom elements html define reactive ownership' },
  { file: 'quick-start', slug: 'quick-start', group: 'START', title: 'Quick Start', summary: 'Install Glint and define your first component.', keywords: 'npm install package greeting props diagnostics configure' },
  { file: 'why-glint', slug: 'why-glint', group: 'START', title: 'Why Glint', summary: 'How Glint compares to Lit, React, Solid, and vanilla Web Components.', keywords: 'framework trade-offs JSX compiler virtual DOM' },
  { file: 'components', slug: 'components', group: 'CORE', title: 'Components', summary: 'define, ctx, setup and template ownership.', keywords: 'props el element root ref effect own connected disconnected emit lifecycle' },
  { file: 'signals', slug: 'signals', group: 'CORE', title: 'Signals', summary: 'signal, computed, peek. The whole reactive surface.', keywords: 'effect batch isSignal isComputed createStateContainer setter get tracking' },
  { file: 'templates', slug: 'templates', group: 'CORE', title: 'Templates', summary: 'Tagged template literals. No JSX, no compiler.', keywords: 'html svg mathml dynamic expression reactive hole arrays template result' },
  { file: 'bindings', slug: 'bindings', group: 'CORE', title: 'Bindings', summary: 'Attribute, boolean attribute, property, event, and ref bindings.', keywords: 'attribute ?disabled .value @click addEventListener ref current input' },
  { file: 'array-mapping', slug: 'array-mapping', group: 'PATTERNS', title: 'Array Mapping', summary: 'Display lists with .map() and stable keys.', keywords: 'each keyed list rows reconciliation duplicate key item index' },
  { file: 'conditional-templates', slug: 'conditional-templates', group: 'PATTERNS', title: 'Conditional Templates', summary: 'Show, hide and switch templates.', keywords: 'when match ternary branches dispose conditional route' },
  { file: 'ownership', slug: 'ownership', group: 'PATTERNS', title: 'Ownership', summary: 'Who created it, who cleans it up.', keywords: 'scope cleanup timer interval observer disposer lifetime event listener' },
  { file: 'shadow-dom', slug: 'shadow-dom', group: 'PATTERNS', title: 'Shadow DOM', summary: 'Opt into Shadow DOM, scoped styles, slots.', keywords: 'define.shadow light DOM style encapsulation host slot' },
  { file: 'models', slug: 'models', group: 'PATTERNS', title: 'Models', summary: 'Reusable state logic via the model() factory.', keywords: 'model owned shared disposeShared reusable state factory' },
  { file: 'diagnostics', slug: 'diagnostics', group: 'REFERENCE', title: 'Diagnostics', summary: 'Runtime warnings for common mistakes.', keywords: 'configure warning construction reads peek unkeyed duplicate component console' },
  { file: 'api-reference', slug: 'api-reference', group: 'REFERENCE', title: 'API Reference', summary: 'Current Glint exports and author-facing context APIs.', keywords: 'exports mount unmount Signal computed effect batch createSignalAdapter tc39Signals isStructural' },
];

export const NAV_GROUPS = ['START', 'CORE', 'PATTERNS', 'REFERENCE'].map(group => ({
  name: group,
  pages: DOCS.filter(page => page.group === group),
}));

export const docHref = page => page.slug ? '/docs/' + page.slug : '/docs';
