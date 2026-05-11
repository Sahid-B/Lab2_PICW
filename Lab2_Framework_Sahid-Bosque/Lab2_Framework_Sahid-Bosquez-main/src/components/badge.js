import { LitElement, html, css } from 'lit';

class MiBadge extends LitElement {
  static properties = {
    text: { type: String }
  };

  constructor() {
    super();
    this.text = 'Etiqueta';
  }

  static styles = css`
    .badge {
      display: inline-flex;
      align-items: center;
      padding: 4px 10px;
      background-color: #f3f4f6;
      border: 1px solid #e5e7eb;
      border-radius: 9999px; /* Pill shape */
      font-size: 12px;
      font-weight: 500;
      color: #4b5563;
      letter-spacing: 0.5px;
      text-transform: uppercase;
    }
  `;

  render() {
    return html`
      <span class="badge">${this.text}</span>
    `;
  }
}

customElements.define('mi-badge', MiBadge);
