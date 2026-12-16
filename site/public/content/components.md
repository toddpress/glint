# Components

`define` registers a custom element and connects its lifetime to a Glint ownership scope. The component function creates state and returns the template to mount inside the element.

## Function form

```js
import { define, html } from '@toddpress/glint';

define('status-pill', ctx => {
  const online = ctx.state.signal(false);

  return html`
    <button aria-pressed=${() => String(online())} @click=${() => online(!online())}>
      ${() => online() ? 'Online' : 'Offline'}
    </button>
  `;
});
```

The callback runs when an element instance connects. Its `ctx.state` container owns signals, computed values, and effects created through it. When the element is removed, Glint disposes that state and the bindings it created.

## Setup and view form

Use an object with `setup` and `view` when you want to separate state construction from markup:

```js
define('price-tag', {
  setup(ctx) {
    const price = ctx.state.signal(Number(ctx.props.price ?? 0));
    return { price };
  },
  view(ctx, local) {
    return html`<strong>$${local.price}</strong>`;
  },
});
```

`setup(ctx)` runs once for the connected component instance. `view(ctx, local)` returns the template value that Glint mounts.

## Context

| Member | Purpose |
| --- | --- |
| `ctx.state` | Component-owned `signal`, `computed`, and `effect` APIs |
| `ctx.props` | Current attributes parsed as a property object |
| `ctx.el` / `ctx.element` | The custom element host |
| `ctx.root` | The light DOM host or the component's Shadow Root |
| `ctx.ref` | Creates a ref for an element expression |
| `ctx.effect(fn)` | Creates a state-owned reactive effect |
| `ctx.own(disposer)` | Adds cleanup to the component's ownership scope |
| `ctx.connected(fn)` | Runs `fn` when the component is connected |
| `ctx.disconnected(fn)` | Runs `fn` when the component is removed |
| `ctx.emit(name, detail)` | Dispatches a bubbling, composed custom event |

## Attributes as props

Glint reads attributes when constructing `ctx.props`. Empty attributes become `true`; scalar values are parsed where possible. Kebab-case names also appear in camel case.

```html
<status-pill initial-state='true'></status-pill>
```

> NOTE: `ctx.props` returns a fresh attribute-derived object. Access it inside a function hole or effect to respond to attribute changes; a value copied out during setup is only the initial value.
