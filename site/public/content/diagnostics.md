# Diagnostics

Glint can warn about common mistakes while you develop. Diagnostics are off by default.

```js
import { configure } from '@toddpress/glint';

configure({ diagnostics: true });
```

Warnings are prefixed with `[glint]`. Diagnostics currently include cases such as duplicate component definitions, unkeyed template rows, and signal reads made while a component is being constructed.

## Signal reads during construction

The component function runs once to create its view. Reading a signal there and expecting a later component-wide rerender is a mistake: Glint updates bindings, not the whole component function.

```js
const count = ctx.state.signal(0);
const value = count(); // sampled once during construction

return html`<p>${value}</p>`;
```

Pass the signal or a function instead:

```js
return html`<p>${count}</p>`;
// or
return html`<p>${() => count()}</p>`;
```

Use `peek(count)` when you intentionally need a one-time, non-tracking sample. It does not make the sampled value reactive.

## Keep diagnostics on while learning

Diagnostics do not change rendering behavior. They add console warnings to help explain ownership and reactivity mistakes; they can be enabled in a development entry point and omitted from production setup.
