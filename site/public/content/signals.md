# Signals

A signal is a callable value. Calling it with no arguments reads; calling it with a value writes.

```js
const count = ctx.state.signal(0);

count();       // 0
count(3);      // set to 3
count();       // 3
```

Glint uses the signal reads made by template bindings and effects to know what should update. Keep reads inside a template expression or effect when you want them to stay reactive.

## Computed values

Computed signals derive a value from other signals and update when their dependencies change.

```js
const count = ctx.state.signal(2);
const doubled = ctx.state.computed(() => count() * 2);

return html`<p>${count} doubled is ${doubled}</p>`;
```

A computed is read-only. Set its source signal instead.

## Effects

Use an effect for work outside the template, such as synchronizing with an external API. Effects created through `ctx.state.effect` or `ctx.effect` belong to the component and are disposed when it is removed.

```js
ctx.effect(() => {
  document.title = `Count: ${count()}`;
});
```

Keep effects small. If the work only changes rendered text, an ordinary template expression is simpler.

## Non-tracking reads

`peek(value)` reads a signal without subscribing the current effect. A signal accessor also has `.peek()`.

```js
import { peek } from '@toddpress/glint';

const currentCount = peek(count);
```

Use non-tracking reads when a value should be sampled but should not cause the current binding or effect to rerun.

## State outside a component

The top-level `signal`, `computed`, `effect`, and `batch` exports work without a component. If you create an effect or computed value outside a component, keep its disposer and call it when that state is no longer needed.
