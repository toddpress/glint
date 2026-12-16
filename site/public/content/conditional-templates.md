# Conditional Templates

Use a function in a template expression when the selected branch depends on a signal. Glint keeps the active template and disposes it when the branch changes.

```js
const user = ctx.state.signal(null);

return html`
  <section>
    ${() => user()
      ? html`<p>Signed in as ${() => user().name}</p>`
      : html`<p>You are signed out.</p>`}
  </section>
`;
```

The function is reactive because it reads `user()`. When the signal changes, Glint replaces the branch and cleans up its bindings and effects.

## Keep static choices static

A regular JavaScript `if` inside the component function runs during component construction. It does not subscribe to later signal changes. Put changing choices in a function hole or use a structural helper.

## `when()` and `match()`

`when(condition, yes, no)` and `match(value, cases)` are explicit structural helpers for larger branches.

```js
import { html, match } from '@toddpress/glint';

return html`
  ${match(() => route(), {
    home: () => html`<home-page></home-page>`,
    settings: () => html`<settings-page></settings-page>`,
    _: () => html`<not-found></not-found>`,
  })}
`;
```

Use a plain ternary for a small two-way branch. The helpers make the branch shape easier to scan when it grows.
