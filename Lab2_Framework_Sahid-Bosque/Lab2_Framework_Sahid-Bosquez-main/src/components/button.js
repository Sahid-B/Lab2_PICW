import { LitElement, html, css } from 'lit';

class MiButton extends LitElement {
  static properties = {
    text: { type: String },
    link: { type: String }
  };

  constructor() {
    super();
    this.text = 'Click Me';
    this.link = '#';
  }

  static styles = css`
    .btn {
      display: inline-block;
      padding: 10px 24px;
      font-size: 15px;
      font-weight: 500;
      color: #374151;
      background: #ffffff;
      border: 1px solid #d1d5db;
      border-radius: 6px;
      cursor: pointer;
      text-decoration: none;
      transition: all 0.2s ease;
    }

    .btn:hover {
      background: #f3f4f6;
      border-color: #9ca3af;
    }
  `;

  render() {
    return html`
      <a href="${this.link}" class="btn">${this.text}</a>
    `;
  }
}

customElements.define('mi-button', MiButton);
