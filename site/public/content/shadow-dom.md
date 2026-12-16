# Shadow DOM

Glint uses light DOM by default. The component's rendered nodes remain children of the custom element, so page CSS can reach them and they participate in the surrounding document.

Use `define.shadow()` when a component needs style and markup isolation.

```js
import { define, html } from '@toddpress/glint';

define.shadow('outlined-card', () => html`
  <style>
    :host { display: block; border: 1px solid #b89450; padding: 1rem; }
    h2 { margin-top: 0; }
  </style>
  <article>
    <h2><slot name='title'>Untitled</slot></h2>
    <slot></slot>
  </article>
`);
```

Glint mounts the template into the element's open Shadow Root. CSS inside that root is scoped by the browser. Slots let the host provide light-DOM content for named or default insertion points.

## Choose deliberately

Light DOM is convenient when the component should inherit page styles or remain easy to inspect. Shadow DOM is useful when the component should encapsulate its internal styling. Either way, the custom element remains a standard browser element.
