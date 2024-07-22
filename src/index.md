# API-first UI components

<!-- .slide: data-theme="black" -->

--

<!-- .slide: data-theme="black" -->
### 🙋 Who writes UI components?

--

<!-- .slide: data-theme="black" -->
### 🛂 Who has complete control over the UI?

--

<!-- .slide: data-theme="black" -->
### ⏱️ Who needs to wait till a new component is developed and released?

--

<!-- .slide: data-theme="yellow" -->
## Lucien Immink

--

<!-- .slide: data-theme="yellow" -->
![Lucien Immink](/assets/lucien-2024.jpg)<!-- .element: class="circle" style="max-height: 20vh" -->

### Principal Consultant @ Team Rockstars IT

#### Google Developer Expert

--

<!-- .slide: data-theme="black" -->
## Menu

- Communication<!-- .element: class="fragment fade-in-then-semi-out" -->
- Design first<!-- .element: class="fragment fade-in-then-semi-out" -->
- Web-components<!-- .element: class="fragment fade-in-then-semi-out" -->
- Custom Elements Manifest<!-- .element: class="fragment fade-in-then-semi-out" -->
- AaaG<!-- .element: class="fragment fade-in-then-semi-out" -->

--

<!-- .slide: data-theme="black" -->

![communication](/assets/law-of-communication.svg)

--

<!-- .slide: data-theme="black" -->

![communication](/assets/comms-server.svg)

--

<!-- .slide: data-theme="black" -->

![communication](/assets/comms-components.svg)

--

<!-- .slide: data-theme="black" -->
## Design First

The entire team can be involved in developing the communication layer:
<ul>
    <li>Providers <span class="muted">(Design system team)</span></li><!-- .element: class="fragment fade-in-then-semi-out" -->
    <li>Consumers <span class="muted">(Web team)</span></li><!-- .element: class="fragment fade-in-then-semi-out" -->
    <li>Product Owner</li><!-- .element: class="fragment fade-in-then-semi-out" -->
</ul>

--

<!-- .slide: data-theme="black" -->
## Framework agnostic

_Independent_ of any framework

- No (peer)dependency on React/Angular/Vue/...<!-- .element: class="fragment fade-in-then-semi-out" -->
- No need to rewrite your own code to use UI component<!-- .element: class="fragment fade-in-then-semi-out" -->
- No upgrade dead-locks<!-- .element: class="fragment fade-in-then-semi-out" -->

--

<!-- .slide: data-theme="black" -->
## Web Components

_Independent_ of any framework

- &lt;template&gt;<!-- .element: class="fragment fade-in-then-semi-out" -->
- &lt;slot&gt;<!-- .element: class="fragment fade-in-then-semi-out" -->
- shadow dom<!-- .element: class="fragment fade-in-then-semi-out" -->
- custom-elements<!-- .element: class="fragment fade-in-then-semi-out" -->
- ❤️ CSS variables<!-- .element: class="fragment fade-in-then-semi-out" -->

--

<!-- .slide: data-theme="black" -->

```html[0|4]
<!DOCTYPE html>
<html lang="en">
  <body>
    <hello-world type="amazing"></hello-world>
    <script type="module" src="hello-world.js"></script>
  </body>
</html>
```

<p>
  <img src="/assets/icons/html.svg" class="icon icon-inline" alt=""> index.html
</p><!-- .element: class="filename" -->

--

<!-- .slide: data-theme="black" -->
## Web Components API

<ul>
    <li>properties <span class="muted">(input)</span></li><!-- .element: class="fragment fade-in-then-semi-out" -->
    <li>events <span class="muted">(output)</span></li><!-- .element: class="fragment fade-in-then-semi-out" -->
    <li>css variables <span class="muted">(styling)</span></li><!-- .element: class="fragment fade-in-then-semi-out" -->
    <li>slots <span class="muted">(placement)</span></li><!-- .element: class="fragment fade-in-then-semi-out" -->
</ul>

--

<!-- .slide: data-theme="black" -->
### Custom elements manifest (CEM)

Many tools need some machine-readable descriptions of custom elements: IDEs, documentation viewers, linters, graphical design tools, etc.<!-- .element: class="fragment fade-in-then-semi-out" -->

Custom elements manifest is an effort to bring together tool owners to standardize on a common specification for a description format.<!-- .element: class="fragment fade-in-then-semi-out" -->

--

<!-- .slide: data-theme="black" -->
## CEM Use cases

- Documentation and demos<!-- .element: class="fragment fade-in-then-semi-out" -->
- Linting<!-- .element: class="fragment fade-in-then-semi-out" -->
- Framework integration<!-- .element: class="fragment fade-in-then-semi-out" -->
- Cataloging<!-- .element: class="fragment fade-in-then-semi-out" -->
- Testing<!-- .element: class="fragment fade-in-then-semi-out" -->

--

<!-- .slide: data-theme="black" -->
### Document your component

```TypeScript[0|4-11|25-27|32]
import { html, css, LitElement } from 'lit';
import { customElement, property } from 'lit/decorators.js';

/**
 * @tag hello-world HTML like web component
 * 
 * @slot container - Your light-dom elements will be placed here
 * 
 * @cssprop --text-color - Controls the text colour
 * @cssprop --background-color - Controls the background colour
 */

@customElement('hello-world')
export class HelloWorld extends LitElement {
  static styles = css`
    :host {
      font-size: 2em;
      padding: 1em;
      background-color: var(--background-color, white);
    }
    p {
      color: var(--text-color, black);
    }
  `
  /**
   * @attr type - What type of world is it today?
   */
  @property()
  type = 'wonderful';

  fire() {
    /** @type {Event} evented - something has happened */
    this.dispatchEvent(new Event('evented'));
  }

  render() {
    return html`<p>Hello ${this.type} world</p><slot></slot>`;
  }
}
```

<p>
  <img src="/assets/icons/typescript.svg" class="icon icon-inline" alt=""> my-element.ts
</p><!-- .element: class="filename" -->

--

<!-- .slide: data-theme="black" data-block="true" -->
## Generate and use

```bash
cem analyze
```

<api-viewer src="./src/custom-elements.json">API viewer not available</api-viewer>

--

<!-- .slide: data-theme="black" -->
## AaaG

Automation as a Gift<!-- .element: class="fragment fade-in-then-semi-out" -->

--

<!-- .slide: data-theme="black" -->
## AaaG examples

- Documentation and demos<!-- .element: class="fragment fade-in-then-semi-out" -->
- Linting<!-- .element: class="fragment fade-in-then-semi-out" -->
- Framework integration<!-- .element: class="fragment fade-in-then-semi-out" -->
- Cataloging<!-- .element: class="fragment fade-in-then-semi-out" -->
- Testing<!-- .element: class="fragment fade-in-then-semi-out" -->

--

<!-- .slide: data-theme="black" -->
## Wrap up

- Communication<!-- .element: class="fragment fade-in-then-semi-out" -->
- Design first<!-- .element: class="fragment fade-in-then-semi-out" -->
- Web-components<!-- .element: class="fragment fade-in-then-semi-out" -->
- Custom Elements Manifest<!-- .element: class="fragment fade-in-then-semi-out" -->
- AaaG<!-- .element: class="fragment fade-in-then-semi-out" -->

--

<!-- .slide: data-theme="black" -->
## Thank you

Contact me:

🏢 [linkedin.com/in/lucien-immink](https://www.linkedin.com/in/lucien-immink/) <br >
🐘 [techhub.social/@lucienimmink](https://techhub.social/@lucienimmink) <br >
