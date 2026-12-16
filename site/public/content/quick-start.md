# Quick Start

Build a small component, register it once, and use its tag as ordinary HTML.

## Install

```sh
npm install @toddpress/glint
```

Import Glint from your application module. You can use Vite or another module-aware dev server to resolve the package; Glint does not require a JSX transform or a template compiler.

## Define a component

```js
import { define, html } from '@toddpress/glint';

define('hello-counter', ctx => {
  const count = ctx.state.signal(0);

  return html`
    <button @click=${() => count(count() + 1)}>
      Clicked ${count} times
    </button>
  `;
});
```

`define` registers `hello-counter` with the browser. The callback runs when an instance connects. It creates a signal and returns a Glint template.

## Use it in HTML

```html
<hello-counter></hello-counter>
```

Glint renders into the custom element's light DOM by default, so the element participates in the page like other HTML. Use `define.shadow(...)` when the component should own a Shadow Root.

## Add a property

Custom element attributes are available through `ctx.props`. Glint parses basic scalar values and provides both the original kebab-case name and a camel-cased form.

```js
define('greeting-card', ctx => {
  const name = ctx.props.name ?? 'there';
  return html`<p>Hello, ${name}.</p>`;
});
```

```html
<greeting-card name='Ada'></greeting-card>
```

## Turn on diagnostics

```js
import { configure } from '@toddpress/glint';

configure({ diagnostics: true });
```

Diagnostics report common mistakes to the console. Keep them enabled while learning or debugging; the default is quiet.
