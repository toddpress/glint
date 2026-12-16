# Templates

`html` is a tagged template literal. Static markup is parsed once and Glint wires each expression to the relevant DOM part.

```js
import { html } from '@toddpress/glint';

const view = html`<p class='greeting'>Hello, ${name}.</p>`;
```

Expressions can provide text, nodes, other templates, arrays of templates, signals, or functions. Functions in node positions are reactive holes: Glint reruns them when signals they read change.

```js
const count = ctx.state.signal(0);

return html`
  <button @click=${() => count(count() + 1)}>
    ${() => count() === 1 ? 'One click' : `${count()} clicks`}
  </button>
`;
```

## Static and reactive expressions

An ordinary expression is evaluated when the component creates its template. Pass a signal directly or use a function when the expression should respond to later changes.

```js
const label = ctx.state.signal('Ready');

return html`
  <p>${label}</p>
  <p>${() => label().toUpperCase()}</p>
`;
```

Glint tracks signal reads made while it evaluates a function hole. It does not rerender a component function.

## Nesting and arrays

Templates can be nested directly. Returning an array of templates from a reactive hole creates a managed list. See [Array Mapping](/docs/array-mapping) for stable keys and reconciliation.

## Namespaces

Glint also exports `svg` and `mathml` template tags for markup in those namespaces.

> NOTE: Dynamic tag names and dynamic attribute names are not supported. Choose the element or attribute in JavaScript and return a template for that branch.
