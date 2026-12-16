# Glint in one page

Glint is a small runtime for building native Web Components with signals and declarative templates. There is no compiler, virtual DOM, JSX, or proprietary component model. Define a custom element, return a template, and Glint keeps the DOM aligned with the signals your template reads.

```js
import { define, html } from '@toddpress/glint';

define('hello-counter', ctx => {
  const count = ctx.state.signal(0);
  const doubled = ctx.state.computed(() => count() * 2);

  return html`
    <button @click=${() => count(count() + 1)}>
      Clicked ${count} times (twice that is ${doubled})
    </button>
  `;
});
```

That is the whole loop: `define` registers an element, `ctx.state.signal` creates state, and `html` describes the view. Signal reads inside a template become fine-grained bindings. Clicking the button changes the text without replacing the component.

## The shape of it

- **Components** are browser custom elements. They work with plain HTML and can be used alongside other frameworks.
- **Signals** are callable values: read with `count()` and write with `count(next)`.
- **Templates** are JavaScript tagged template literals. A function in a template expression is a reactive hole.
- **Ownership** is explicit. Glint tracks the effects, bindings, list rows, and branches a component creates and disposes them with their owner.

> NOTE: Glint is experimental. APIs and behavior can change before a stable release.

## Keep going

Start with the [Quick Start](/docs/quick-start), or go directly to [components](/docs/components), [signals](/docs/signals), and [templates](/docs/templates).
