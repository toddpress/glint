# Ownership

Glint gives each component an ownership scope. Reactive effects, template bindings, event listeners, refs, conditional branches, and managed list rows belong to the scope that created them.

When a component is removed, Glint disposes its scope. That stops its effects, removes event listeners, clears refs, and removes content owned by its templates. You do not need to retain individual disposers for ordinary template work.

## External resources

Use `ctx.own()` to connect resources outside Glint to the component lifetime.

```js
define('clock-readout', ctx => {
  const time = ctx.state.signal(new Date().toLocaleTimeString());

  ctx.connected(() => {
    const timer = setInterval(() => {
      time(new Date().toLocaleTimeString());
    }, 1000);
    ctx.own(() => clearInterval(timer));
  });

  return html`<time>${time}</time>`;
});
```

The disposer runs when the component's scope is disposed. The hooks run for the component's connected lifetime: `connected` runs after the first render, and `disconnected` runs when the instance is truly removed. A native move within the document preserves the existing runtime.

## Branches and keyed rows

A conditional branch owns its own subtree. A keyed list row owns its local bindings and state for as long as its key remains in the list. Removing a branch or row disposes that child scope without affecting its siblings.

> NOTE: An effect created with `ctx.effect()` is component-owned. `ctx.own(disposer)` is for resources Glint did not create, such as timers, observers, or subscriptions.
