import { html, css, LitElement } from 'lit';
import { customElement, property } from 'lit/decorators.js';

/**
 * @cssprop [--text-color=black] - Controls the text colour
 * @cssprop [--background-color=white] - Controls the background colour
 */

@customElement('hello-world')
export class HelloWorld extends LitElement {
  static styles = css`
    :host {
      display: block;
      font-size: 2em;
      padding: 1em;
      background-color: var(--background-color, white);
    }
    p {
      color: var(--text-color, black);
    }
  `
  /**
   * What type is the world today?
   */
  @property()
  type = 'wonderful';

  private fire() {
    /** @type {Event} gift - I'm bearing a gift */
    this.dispatchEvent(new Event('🎁'));
  }
  
  private fire2() {
    /** @type {Event} bomb - This was a mistake... */
    this.dispatchEvent(new Event('💣'));
  }

  render() {
    return html`<p>Hello ${this.type} world</p><p><button @click=${this.fire}>👆</button><button @click=${this.fire2}>👇</button></p>`;
  }
}