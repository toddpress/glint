# Why Glint

Glint is for people who want component boundaries and fine-grained reactivity while keeping the browser's own component and DOM model in view.

## Start with the platform

A Glint component is a real custom element. It can be declared in HTML, styled with ordinary CSS, and embedded by a page that uses no framework. Glint adds template bindings and lifecycle ownership; it does not replace the DOM with a parallel tree.

## No compilation model

Write JavaScript tagged templates directly. Glint does not ask for JSX, decorators, a macro, or a component-file format. A bundler is still useful for resolving npm packages and shipping assets, but it does not have to transform Glint templates.

## Fine-grained updates

Signals describe changing values. A template binding subscribes to the signals it reads, so changing a value updates the relevant text, attribute, property, or list. There is no component-wide render function that must run after each change.

```js
const count = ctx.state.signal(0);
const label = ctx.state.computed(() => `Count: ${count()}`);

return html`<output>${label}</output>`;
```

## The trade-offs

| If you want… | Glint gives you… | You may prefer… |
| --- | --- | --- |
| Standard browser integration | Native custom elements and light DOM by default | A framework with its own component tree, if its conventions are the product |
| No JSX or template compiler | JavaScript templates interpreted by the runtime | JSX if your team values its tooling and ecosystem |
| Fine-grained reactive updates | Signals and explicit ownership | A broader framework if you need its routing, data, and application conventions |
| A very small API | A focused runtime with few abstractions | Lit or another established library if its integrations and maturity matter more |

Glint is smaller in scope than React, Lit, or Solid. Those projects have larger ecosystems and longer production histories. Choose them when those advantages matter more than Glint's narrower model.

## Where Glint fits

Glint is a reasonable fit for browser-native widgets, embedded components, small applications, and teams who want to understand the runtime they use. It is experimental, so evaluate the API and upgrade risk before adopting it for a high-stakes production system.
