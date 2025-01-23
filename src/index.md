<!-- .slide: data-theme="black" data-background-emoji="✨"-->
# Design-First APIs for UI Components

<span>🌐 [api-first-ui-components.netlify.app](https://api-first-ui-components.netlify.app/)</span>

---

<!-- .slide: data-theme="black" data-background-emoji="🙋"-->
### Who writes UI components?

---

<!-- .slide: data-theme="black" data-background-emoji="👮‍♀️"-->
### Who has control over all UI?

---

<!-- .slide: data-theme="black" data-background-emoji="⌛"-->
### Who needs to wait till a new component is developed and released?

---

<!-- .slide: data-theme="yellow" data-background-emoji="📎"-->
## Lucien Immink

---

<!-- .slide: data-theme="yellow" data-clippy="It looks like you are looking at a consultant, shall we move on?" -->
![Lucien Immink](/assets/lucien-2024.jpg)<!-- .element: class="circle" style="max-height: 20vh" -->

### Principal Consultant @ Team Rockstars IT

#### Google Developer Expert

---

<!-- .slide: data-theme="black" data-background-emoji="👨‍🍳"-->
## Menu

- Communication<!-- .element: class="fragment fade-in-then-semi-out" -->
- Design first<!-- .element: class="fragment fade-in-then-semi-out" -->
- Web-components<!-- .element: class="fragment fade-in-then-semi-out" -->
- Custom Elements Manifest<!-- .element: class="fragment fade-in-then-semi-out" -->
- AaaG<!-- .element: class="fragment fade-in-then-semi-out" -->

---

<!-- .slide: data-theme="black" -->

![communication](/assets/law-of-communication.svg)

---

<!-- .slide: data-theme="black" -->

![communication](/assets/comms-server.svg)

---

<!-- .slide: data-theme="black" -->

![communication](/assets/comms-components.svg)

---

<!-- .slide: data-theme="black" data-background-emoji="👨‍👩‍👧‍👦"-->
## Design First

All stakeholders _can_ be involved in developing the communication layer:
<ul>
    <li>Providers <span class="muted">(Design system team)</span></li><!-- .element: class="fragment fade-in-then-semi-out" -->
    <li>Consumers <span class="muted">(Web team)</span></li><!-- .element: class="fragment fade-in-then-semi-out" -->
    <li>Roadmaps <span class="muted">(Product Owners)</span></li></li><!-- .element: class="fragment fade-in-then-semi-out" -->
</ul>

---

<!-- .slide: data-theme="black" data-background-emoji="🚫"-->
## Framework agnostic

_Independent_ of any framework

- No (peer)dependency on React/Angular/Vue/...<!-- .element: class="fragment fade-in-then-semi-out" -->
- No need to rewrite your code to use UI component<!-- .element: class="fragment fade-in-then-semi-out" -->
- No upgrade dead-locks<!-- .element: class="fragment fade-in-then-semi-out" -->

---

<!-- .slide: data-theme="black" data-background-emoji="🗹"-->
## Web Components

_Independent_ of any framework

- &lt;template&gt;, &lt;slot&gt;<!-- .element: class="fragment fade-in-then-semi-out" -->
- shadow dom<!-- .element: class="fragment fade-in-then-semi-out" -->
- custom-elements<!-- .element: class="fragment fade-in-then-semi-out" -->
- part of the web platform<!-- .element: class="fragment fade-in-then-semi-out" -->

---

<!-- .slide: data-theme="black" data-background-emoji="🧑‍💻"-->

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

---

<!-- .slide: data-theme="black" data-background-emoji="📋"-->
## Web (Components) API

<ul>
    <li>properties <span class="muted">(input)</span></li><!-- .element: class="fragment fade-in-then-semi-out" -->
    <li>events <span class="muted">(output)</span></li><!-- .element: class="fragment fade-in-then-semi-out" -->
    <li>slots <span class="muted">(placement)</span></li><!-- .element: class="fragment fade-in-then-semi-out" -->
    <li>css (variables) <span class="muted">(styling)</span></li><!-- .element: class="fragment fade-in-then-semi-out" -->
</ul>

---

<!-- .slide: data-theme="black" -->
### Custom elements manifest (CEM)

Many tools need some machine-readable descriptions of custom elements: IDEs, documentation viewers, linters, graphical design tools, etc.<!-- .element: class="fragment fade-in-then-semi-out" -->

Custom elements manifest is an effort to bring together tool owners to standardize on a common specification for a description format.<!-- .element: class="fragment fade-in-then-semi-out" -->

---

<!-- .slide: data-theme="black" data-background-emoji="🤔" -->
## Design-first or not to design-first

<ul>
    <li>Write CEM first <span class="muted">or</span></li><!-- .element: class="fragment fade-in-then-semi-out" -->
    <li>Write skeleton component to generate CEM</li><!-- .element: class="fragment fade-in-then-semi-out" -->
</ul>

---

<!-- .slide: data-theme="black" data-background-emoji="👩‍💻" -->
## Custom Element Manifest

```json[0|9-20|45-60|61-70]
{
  "kind": "javascript-module",
  "path": "components/hello-world.ts",
  "declarations": [
    {
      "kind": "class",
      "description": "Hello generated world! Click for a gift or a bomb",
      "name": "HelloWorld",
      "cssProperties": [
        {
          "description": "Controls the text colour",
          "name": "--text-color",
          "default": "black"
        },
        {
          "description": "Controls the background colour",
          "name": "--background-color",
          "default": "red"
        }
      ],
      "members": [
        {
          "kind": "field",
          "name": "type",
          "type": {
            "text": "string"
          },
          "default": "\"wonderful\"",
          "description": "What type is the world today?",
          "attribute": "type"
        },
        {
          "kind": "method",
          "name": "eventFunctionGift",
          "privacy": "private",
          "description": "Write function that dispatches the event Gift"
        },
        {
          "kind": "method",
          "name": "eventFunctionBomb",
          "privacy": "private",
          "description": "Write function that dispatches the event Bomb"
        }
      ],
      "events": [
        {
          "name": "Gift",
          "type": {
            "text": "Event"
          },
          "description": "gift - I'm bearing a gift"
        },
        {
          "name": "Bomb",
          "type": {
            "text": "Event"
          },
          "description": "bomb - This was a mistake..."
        }
      ],
      "attributes": [
        {
          "name": "type",
          "type": {
            "text": "string"
          },
          "default": "wonderful",
          "description": "What type is the world today?",
          "fieldName": "type"
        }
      ],
      "superclass": {
        "name": "LitElement",
        "package": "lit"
      },
      "tagName": "hello-world",
      "customElement": true
    }
  ],
  "exports": [
    {
      "kind": "js",
      "name": "HelloWorld",
      "declaration": {
        "name": "HelloWorld",
        "module": "components/hello-world.ts"
      }
    },
    {
      "kind": "custom-element-definition",
      "name": "hello-world",
      "declaration": {
        "name": "HelloWorld",
        "module": "components/hello-world.ts"
      }
    }
  ]
}
```

<p>
  <img src="/assets/icons/javascript.svg" class="icon icon-inline" alt=""> custom-elements.json
</p><!-- .element: class="filename" -->

---

<!-- .slide: data-theme="black" data-background-emoji="🩻" data-clippy="Did you know that paperclips never wear clothes?" -->
## Skeleton components

- Define properties<!-- .element: class="fragment fade-in-then-semi-out" -->
- Define events<!-- .element: class="fragment fade-in-then-semi-out" -->
- Define slots<!-- .element: class="fragment fade-in-then-semi-out" -->
- Define CSS variables<!-- .element: class="fragment fade-in-then-semi-out" -->
- In short: Define your API<!-- .element: class="fragment fade-in-then-semi-out" -->

---

<!-- .slide: data-theme="black" data-background-emoji="👨‍💻"-->
### Create 🩻 component

```TypeScript[0|6-11|13-22|24-53]
import { html, css, LitElement } from "lit"
import { customElement, property } from "lit/decorators.js"

@customElement("hello-world")
export class HelloWorld extends LitElement {
  static styles = css`
    :host {
      color: var(--text-color, black);
      background-color: var(--background-color, red);
    }
  `

  @property()
  type = "wonderful"

  private eventFunctionGift() {
    this.dispatchEvent(new Event("Gift"))
  }

  private eventFunctionBomb() {
    this.dispatchEvent(new Event("Bomb"))
  }

  render() {
    return html`
      <h1>HelloWorld - &lt;hello-world&gt;&lt;/hello-world&gt;</h1>
      <p>Hello generated world! Click for a gift or a bomb</p>

      <h2>CSS variables</h2>
      <ul>
        <li>
          <span style="color: var(--text-color, black)"
            >current text-color: --text-color default value: black</span
          >
        </li>
        <li>
          <span style="color: var(--background-color, red)"
            >current text-color: --background-color default value: red</span
          >
        </li>
      </ul>

      <h2>Attributes</h2>
      <ul>
        <li>type = ${this.type}</li>
      </ul>

      <h2>Events</h2>
      <ul>
        <li><button @click=${this.eventFunctionGift}>trigger Gift</button></li>
        <li><button @click=${this.eventFunctionBomb}>trigger Bomb</button></li>
      </ul>
    `
  }
}

```

<p>
  <img src="/assets/icons/typescript.svg" class="icon icon-inline" alt=""> hello-world.ts
</p><!-- .element: class="filename" -->

---

<!-- .slide: data-theme="black" data-background-emoji="👩‍💻"-->
### Document 🩻 component

```TypeScript[0|4-9|20,24,26,30,32]
import { html, css, LitElement } from "lit"
import { customElement, property } from "lit/decorators.js"

/**
* Hello generated world! Click for a gift or a bomb
*
* @cssprop [--text-color=black] - Controls the text colour
* @cssprop [--background-color=red] - Controls the background colour
*/

@customElement("hello-world")
export class HelloWorld extends LitElement {
  static styles = css`
    :host {
      color: var(--text-color, black);
      background-color: var(--background-color, red);
    }
  `

  /** What type is the world today? */
  @property()
  type = "wonderful"

  /** Write function that dispatches the event Gift */
  private eventFunctionGift() {
    /** @type {Event} gift - I'm bearing a gift */
    this.dispatchEvent(new Event("Gift"))
  }

  /** Write function that dispatches the event Bomb */
  private eventFunctionBomb() {
    /** @type {Event} bomb - This was a mistake... */
    this.dispatchEvent(new Event("Bomb"))
  }

  render() {
    return html`
      <h1>HelloWorld - &lt;hello-world&gt;&lt;/hello-world&gt;</h1>
      <p>Hello generated world! Click for a gift or a bomb</p>

      <h2>CSS variables</h2>
      <ul>
        <li>
          <span style="color: var(--text-color, black)"
            >current text-color: --text-color default value: black</span
          >
        </li>
        <li>
          <span style="color: var(--background-color, red)"
            >current text-color: --background-color default value: red</span
          >
        </li>
      </ul>

      <h2>Attributes</h2>
      <ul>
        <li>type = ${this.type}</li>
      </ul>

      <h2>Events</h2>
      <ul>
        <li><button @click=${this.eventFunctionGift}>trigger Gift</button></li>
        <li><button @click=${this.eventFunctionBomb}>trigger Bomb</button></li>
      </ul>
    `
  }
}

```

<p>
  <img src="/assets/icons/typescript.svg" class="icon icon-inline" alt=""> hello-world.ts
</p><!-- .element: class="filename" -->

---

<!-- .slide: data-theme="black" data-block="true" data-background-emoji="🪄"-->
## 🧙‍♂️ magic time ✨🌈

<api-viewer src="./src/custom-elements.json" selected="hello-world">API viewer not available</api-viewer><!-- .element: class="fragment fade-in" -->

---

<!-- .slide: data-theme="black" data-background-emoji="💭" data-clippy="It seems like you are having trouble speaking, is that correct?" -->
## AaaG

Automation as a Gift<!-- .element: class="fragment fade-in-then-semi-out" -->

---

<!-- .slide: data-theme="black" data-background-emoji="💡"-->
## AaaG examples

- Demos<!-- .element: class="fragment fade-in-then-semi-out" -->
- Linting<!-- .element: class="fragment fade-in-then-semi-out" -->
- Testing<!-- .element: class="fragment fade-in-then-semi-out" -->
- Cataloging<!-- .element: class="fragment fade-in-then-semi-out" -->
- Generation<!-- .element: class="fragment fade-in-then-semi-out" -->
- Integration<!-- .element: class="fragment fade-in-then-semi-out" -->
- Documentation<!-- .element: class="fragment fade-in-then-semi-out" -->

---

<!-- .slide: data-theme="black" data-background-emoji="📑"-->
## Getting started

<ul>
    <li><a href="https://lit.dev">lit.dev</a> <span class="muted">(web component library)</span></li><!-- .element: class="fragment fade-in" -->
    <li><a href="https://custom-elements-manifest.open-wc.org/">custom-elements-manifest.open-wc.org</a> <span class="muted">(CEM)</span></li><!-- .element: class="fragment fade-in" -->
    <li><a href="https://custom-elements-manifest.open-wc.org/analyzer/plugins/intro/">custom-elements-manifest.open-wc.org/analyzer/plugins/intro/</a> <span class="muted">(AaaG)</span></li><!-- .element: class="fragment fade-in" -->
    <li><a href="https://github.com/lucienimmink/skeleton-component-generator">github.com/lucienimmink/skeleton-component-generator</a> <span class="muted">(AaaG - design first APIs)</span></li><!-- .element: class="fragment fade-in" -->
    <li><a href="https://medium.com/team-rockstars-it/api-first-ui-components-c24fd242053d">medium.com/team-rockstars-it/api-first-ui-components-c24fd242053d</a> <span class="muted">(written version)</span></li><!-- .element: class="fragment fade-in" -->
    <li><a href="https://api-first-ui-components.netlify.app/">api-first-ui-components.netlify.app</a> <span class="muted">(this presentation)</span></li><!-- .element: class="fragment fade-in" -->
</ul>

<span class="muted">📸 this is the best time to take a picture</span><!-- .element: class="fragment muted fade-in" -->

---

<!-- .slide: data-theme="black" data-background-emoji="🎀"-->
## Wrap up

- Communication<!-- .element: class="fragment fade-in-then-semi-out" -->
- Design first<!-- .element: class="fragment fade-in-then-semi-out" -->
- Web-components<!-- .element: class="fragment fade-in-then-semi-out" -->
- Custom Elements Manifest<!-- .element: class="fragment fade-in-then-semi-out" -->
- AaaG<!-- .element: class="fragment fade-in-then-semi-out" -->

---

<!-- .slide: data-theme="black" data-background-emoji="🙏" -->
## Thank you

Contact me:

🦋 [@lucienimmink.bsky.social](https://bsky.app/profile/lucienimmink.bsky.social) <br >
🏢 [linkedin.com/in/lucien-immink](https://www.linkedin.com/in/lucien-immink/) <br >

<!-- .slide: data-theme="black" -->
---

![QR code](/assets/review-my-session.png)<!-- .element: style="max-height: 50vh" -->
