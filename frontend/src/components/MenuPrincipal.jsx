// frontend/src/components/MenuPrincipal.jsx
import { Link } from 'react-router-dom';
import '../assets/styles/components/menuPrincipal.css';

export default function MenuPrincipal() {
  return (
    <div className="menu-principal-container">
      <h1 className="menu-principal-title">Bloodborne</h1>
      
      <nav className="menu-principal-grid">
        <Link to="/gema" className="menu-principal-card">
          Gema
        </Link>
        <Link to="/runa" className="menu-principal-card">
          Runa
        </Link>
        <Link to="/roca" className="menu-principal-card">
          Roca
        </Link>
        <Link to="/arma" className="menu-principal-card">
          Arma
        </Link>
      </nav>
    </div>
  );
}