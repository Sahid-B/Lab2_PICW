import { LitElement, html, css } from 'lit';

class EquipoPage extends LitElement {
  static styles = css`
    .equipo-container {
      padding: 40px 20px;
      max-width: 1000px;
      margin: 0 auto;
      text-align: center;
      animation: fadeIn 1s ease-in-out;
    }

    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(10px); }
      to { opacity: 1; transform: translateY(0); }
    }

    h1 {
      color: #111827;
      margin-bottom: 40px;
      font-weight: 600;
    }

    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 30px;
    }

    .card {
      background: #ffffff;
      padding: 30px;
      border-radius: 12px;
      border: 1px solid #e5e7eb;
      box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1);
      transition: transform 0.2s ease, box-shadow 0.2s ease;
      display: flex;
      flex-direction: column;
      align-items: center;
    }

    .card:hover {
      transform: translateY(-3px);
      box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
    }

    .avatar {
      width: 120px;
      height: 120px;
      border-radius: 50%;
      object-fit: cover;
      margin-bottom: 20px;
      border: 3px solid #e5e7eb;
    }

    .name {
      color: #111827;
      font-size: 20px;
      font-weight: 600;
      margin: 0 0 5px 0;
    }

    .role {
      color: #3b82f6;
      font-size: 14px;
      font-weight: 500;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      margin: 0 0 15px 0;
    }

    .description {
      color: #4b5563;
      font-size: 15px;
      line-height: 1.5;
      margin: 0;
    }
  `;

  render() {
    return html`
      <div class="equipo-container">
        <h1>Nuestro Equipo de Trabajo</h1>
        <div class="grid">
          <div class="card">
            <img class="avatar" src="https://i.pravatar.cc/150?img=11" alt="Ana López">
            <h2 class="name">Ana López</h2>
            <p class="role">Directora Creativa</p>
            <p class="description">Experta en diseño de interfaces y experiencia de usuario. Apasionada por los videojuegos retro y el arte digital.</p>
          </div>
          <div class="card">
            <img class="avatar" src="https://i.pravatar.cc/150?img=13" alt="Carlos Gómez">
            <h2 class="name">Carlos Gómez</h2>
            <p class="role">Desarrollador Principal</p>
            <p class="description">Especialista en desarrollo frontend y arquitecturas web. Amante de los juegos de estrategia en tiempo real.</p>
          </div>
          <div class="card">
            <img class="avatar" src="https://i.pravatar.cc/150?img=5" alt="Laura Martínez">
            <h2 class="name">Laura Martínez</h2>
            <p class="role">Redactora Jefe</p>
            <p class="description">Periodista especializada en tecnología y gaming. Siempre en busca de las últimas novedades del sector.</p>
          </div>
        </div>
      </div>
    `;
  }
}

customElements.define('equipo-page', EquipoPage);
