import { LitElement, html, css } from 'lit';

class NuevaNoticiaPage extends LitElement {
  static styles = css`
    .form-container {
      max-width: 600px;
      margin: 40px auto;
      padding: 30px;
      background: #ffffff;
      border-radius: 12px;
      border: 1px solid #e5e7eb;
      box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1);
      animation: fadeIn 1s ease-in-out;
    }

    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(10px); }
      to { opacity: 1; transform: translateY(0); }
    }

    h1 {
      color: #111827;
      margin-top: 0;
      margin-bottom: 25px;
      font-weight: 600;
      text-align: center;
    }

    .form-group {
      margin-bottom: 20px;
      display: flex;
      flex-direction: column;
      text-align: left;
    }

    label {
      color: #374151;
      font-weight: 500;
      margin-bottom: 8px;
      font-size: 14px;
    }

    input, select, textarea {
      width: 100%;
      padding: 10px 12px;
      border: 1px solid #d1d5db;
      border-radius: 6px;
      font-size: 15px;
      color: #111827;
      background-color: #f9fafb;
      transition: border-color 0.2s, box-shadow 0.2s;
      box-sizing: border-box;
      font-family: inherit;
    }

    input:focus, select:focus, textarea:focus {
      outline: none;
      border-color: #3b82f6;
      box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
    }

    textarea {
      resize: vertical;
      min-height: 120px;
    }

    button {
      width: 100%;
      background-color: #3b82f6;
      color: white;
      border: none;
      padding: 12px 20px;
      border-radius: 6px;
      font-size: 16px;
      font-weight: 500;
      cursor: pointer;
      transition: background-color 0.2s;
      margin-top: 10px;
    }

    button:hover {
      background-color: #2563eb;
    }
  `;

  render() {
    return html`
      <div class="form-container">
        <h1>Registrar Nueva Noticia</h1>
        <form @submit="${this._handleSubmit}">
          <div class="form-group">
            <label for="titulo">Título de la noticia</label>
            <input type="text" id="titulo" name="titulo" placeholder="Ej. Lanzamiento de nuevo juego" required>
          </div>
          
          <div class="form-group">
            <label for="categoria">Categoría</label>
            <select id="categoria" name="categoria" required>
              <option value="" disabled selected>Selecciona una categoría</option>
              <option value="lanzamientos">Lanzamientos</option>
              <option value="actualizaciones">Actualizaciones</option>
              <option value="rumores">Rumores</option>
              <option value="eventos">Eventos eSports</option>
            </select>
          </div>
          
          <div class="form-group">
            <label for="imagen">URL de la Imagen</label>
            <input type="url" id="imagen" name="imagen" placeholder="https://ejemplo.com/imagen.jpg" required>
          </div>
          
          <div class="form-group">
            <label for="descripcion">Descripción</label>
            <textarea id="descripcion" name="descripcion" placeholder="Escribe el contenido de la noticia aquí..." required></textarea>
          </div>
          
          <button type="submit">Enviar Noticia</button>
        </form>
      </div>
    `;
  }

  _handleSubmit(e) {
    e.preventDefault();
    alert('Noticia enviada correctamente');
    e.target.reset();
  }
}

customElements.define('nueva-noticia-page', NuevaNoticiaPage);
