import { html, css, LitElement } from 'lit';
import { customElement, property } from 'lit/decorators.js';

/**
 * @slot container - Your light-dom elements will be placed here
 * 
 * @cssprop [--header-color=black] - Controls the header colour
 * @cssprop [--text-color=black] - Controls the text colour
 * @cssprop [--background-color=white] - Controls the background colour
 */

@customElement('catalog-item')
export class CatalogItem extends LitElement {
  static styles = css`
    :host {
      display: block;
      background-color: var(--background-color, white);
    }
    h1 {
      color: var(--header-color, black);
      margin:0;
    }
    p {
      color: var(--text-color, black);
    }
  `
  /**
   * ID of the catalog item
   */
  @property({ type: Number, attribute: 'product-id' })
  productId = -1;

  @property({ type: Boolean, attribute: 'is-visible'})
  isVisible = true;

  private _doPurchase() {
    /** @type {Event} send intent tu purchase this item */
    this.dispatchEvent(new CustomEvent('purchase', { detail: { productId: this.productId }}));
  }
  render() {
    return html`
      <h1>Product details</h1>
      <p>
        Product ID: ${this.productId} <br>
        is product visible: ${this.isVisible} <br>
      </p>
      <p>
        slot: container <br>
        <slot name="container"></slot>
      </p>
      <button @click=${this._doPurchase}>Buy now</button>
    `;
  }
}