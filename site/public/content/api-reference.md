# API Reference

Glint's public surface is small and organized around templates, components, signals, structural patterns, models, and diagnostics.

## Templates and components

| Export | Purpose |
| --- | --- |
| `html`, `svg`, `mathml` | Create tagged template results for HTML, SVG, and MathML |
| `define(name, definition, options?)` | Register a light-DOM custom element |
| `define.shadow(name, definition, options?)` | Register a custom element that renders in an open Shadow Root |
| `define.light(name, definition, options?)` | Explicit light-DOM registration |
| `mount(root, value)` | Mount a template value into an existing root |
| `unmount(root)` | Unmount content previously mounted into a root |
| `ref()` | Create a DOM element ref |

## Signals

| Export | Purpose |
| --- | --- |
| `signal(initial)` | Create a writable signal accessor |
| `computed(fn)` | Create a read-only derived signal |
| `effect(fn)` | Run a reactive effect and return its disposer |
| `batch(fn)` | Group signal writes |
| `peek(value)` | Read a signal without tracking it |
| `isSignal(value)` / `isComputed(value)` | Inspect signal accessors |
| `createStateContainer()` | Create a disposable state container |
| `createSignalAdapter(adapter)` | Validate a compatible signal adapter |
| `tc39Signals` | The current default adapter object; backed by Preact Signals |

Within a component, use `ctx.state.signal`, `ctx.state.computed`, and `ctx.state.effect` so created resources are owned by that component.

## Structural patterns and models

`each(items, view)` and `each(items, key, view)` create list patterns. `when(condition, yes, no?)` creates a two-way branch. `match(value, cases)` selects a keyed branch. The default list path is a reactive `.map()` expression with a stable `key` on each root template.

`model(factory)` creates a reusable model helper. `model.owned(factory)` ties an instance's `dispose()` method to a context. `model.shared(key, factory)` creates shared keyed state; `model.disposeShared(key)` disposes it.

## Component context

`define` passes a context with `el` and `element` (the host), `root` (the rendering root), `state`, `props`, `effect`, `own`, `connected`, `disconnected`, `ref`, `internals`, and `emit`.

`ctx.state` provides `signal`, `computed`, `effect`, `own`, `dispose`, and a `disposed` flag. Component state is disposed with its element.

## Diagnostics

`configure({ diagnostics: true })` enables warnings. `getConfig()` returns the current config, and `warn(message, detail?)` emits a prefixed warning when diagnostics are enabled.

> NOTE: Glint is experimental. This reference reflects the current source API; check the repository before relying on an API across releases.
