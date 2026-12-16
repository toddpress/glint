# Array Mapping

Return an array of templates from a reactive expression to render a list. Give each root template a stable `key` so Glint can preserve the matching row when items are inserted, removed, or reordered.

```js
const tasks = ctx.state.signal([
  { id: 'a', title: 'Read the docs' },
  { id: 'b', title: 'Build a component' },
]);

return html`
  <ul>
    ${() => tasks().map(task => html`
      <li key=${task.id}>${task.title}</li>
    `)}
  </ul>
`;
```

The key is ownership metadata for Glint. It is read from the root template and is not written as a DOM attribute. Keep it stable and unique among the siblings in that list.

## Why keys matter

Glint uses a key to associate a rendered range with its data item. When a key remains present, the row and its local effects stay with that item. When a key disappears, the row is disposed. Duplicate keys throw an error.

> NOTE: Without a key, Glint falls back to positional ownership and reports a diagnostic when diagnostics are enabled. Positional ownership can be acceptable for a fixed list, but it is usually wrong for rows that can move or contain local state.

## `each()` for an explicit list view

`each(items, key, view)` is an advanced alternative when you want to keep list construction separate from the enclosing template.

```js
import { each, html } from '@toddpress/glint';

return html`
  <ul>
    ${each(tasks, task => task.id, task => html`
      <li>${() => task().title}</li>
    `)}
  </ul>
`;
```

`each` passes reactive item and index accessors to its view. Use `.map()` first; reach for `each()` when its explicit key and view functions make a complex list easier to reason about.
