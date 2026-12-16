# Models

`model(factory)` creates a reusable state factory. Pass a component's `ctx.state` when you use the model so its signals and effects share the component's lifetime.

```js
import { define, html, model } from '@toddpress/glint';

const useCounter = model(state => {
  const count = state.signal(0);
  return {
    count,
    increment: () => count(count() + 1),
  };
});

define('model-counter', ctx => {
  const counter = useCounter(ctx.state);
  return html`
    <button @click=${counter.increment}>${counter.count}</button>
  `;
});
```

The model factory receives the state container; it does not register a component or render markup. This keeps state logic reusable while leaving view structure with the component.

## Owned model instances

`model.owned(factory)` returns a helper that accepts a component context and registers an instance's `dispose()` method with that component's state scope when one exists.

```js
const useSearch = model.owned(state => {
  const query = state.signal('');
  return { query };
});

define('search-box', ctx => {
  const search = useSearch(ctx);
  return html`<input .value=${search.query}>`;
});
```

## Shared model instances

`model.shared(key, factory)` creates one shared instance per key. The returned helper takes no arguments; `model.disposeShared(key)` disposes and removes that shared instance.

```js
const useSession = model.shared('session', state => {
  const user = state.signal(null);
  return { user };
});

const session = useSession();
```

Use shared state only when application-wide lifetime and coordination are intended. A component-owned model is the safer default.
