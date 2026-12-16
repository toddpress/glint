# Bindings

Glint treats template expressions in attributes as explicit DOM bindings. Use the prefix that describes how a value should reach the element.

| Syntax | Binding | Example |
| --- | --- | --- |
| `name=${value}` | HTML attribute; null and false remove it | `title=${label}` |
| `?name=${value}` | Boolean attribute toggled by truthiness | `?disabled=${busy}` |
| `.name=${value}` | DOM property assignment | `.value=${text}` |
| `@event=${handler}` | Native event listener | `@click=${save}` |
| `${ref}` in an opening tag | Element ref assignment | `<input ${inputRef}>` |

```js
import { define, html } from '@toddpress/glint';

define('name-field', ctx => {
  const name = ctx.state.signal('');
  const input = ctx.ref();

  return html`
    <label>
      Name
      <input ${input} .value=${name} @input=${event => name(event.currentTarget.value)}>
    </label>
    <button ?disabled=${() => !name().trim()}>Save</button>
  `;
});
```

Attribute values may include static text around a single dynamic expression. Use a function when a property or attribute depends on a signal and must update later.

## Events

Event bindings attach listeners with `addEventListener` and remove them when the owning template is disposed. The handler receives the browser's event object.

## Refs

Create a ref with `ctx.ref()` or the top-level `ref()` export. Place it as a standalone expression in an opening tag; Glint assigns the element to `ref.current` and clears it when that binding is disposed.
