// frontend/src/components/Navbar.jsx
import { useAuth } from "../hooks/useAuth";
import { useNavigate, useLocation } from 'react-router-dom';
import '../assets/styles/components/navbar.css';

export default function Navbar() {
  const { usuario, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = async () => {
    await logout();
    window.location.href = '/'; 
  };

  if (!usuario || !location.pathname.startsWith('/admin')) {
    return null;
  }

  return (
    <nav className="navbar">
      <div>
        <h3 className="navbar-brand">Bloodborne Admin 🩸</h3>
        <div className="navbar-links">
          <button
            onClick={() => navigate('/')}
            className="nav-link"
          >
            Menú
          </button>
          <button
            onClick={() => navigate('/admin/gemas')}
            className={`nav-link ${location.pathname.startsWith('/admin/gemas') ? 'active' : ''}`}
          >
            Gemas
          </button>
          <button
            onClick={() => navigate('/admin/runas')}
            className={`nav-link ${location.pathname.startsWith('/admin/runas') ? 'active' : ''}`}
          >
            Runas
          </button>
          <button
            onClick={() => navigate('/admin/rocas')}
            className={`nav-link ${location.pathname.startsWith('/admin/rocas') ? 'active' : ''}`}
          >
            Rocas
          </button>
           <button
            onClick={() => navigate('/admin/armas')}
            className={`nav-link ${location.pathname.startsWith('/admin/armas') ? 'active' : ''}`}
          >
            Armas
          </button>
          <button
            onClick={() => navigate('/admin/motos')}
            className={`nav-link ${location.pathname.startsWith('/admin/motos') ? 'active' : ''}`}
          >
            Motos
          </button>
          <button
            onClick={() => navigate('/admin/usuarios')}
            className={`nav-link ${location.pathname.startsWith('/admin/usuarios') ? 'active' : ''}`}
          >
            Usuarios
          </button>
        </div>
      </div>
      
      <div className="nav-user-info">
        <span>Bienvenido, <strong>{usuario.nombre}</strong></span>
        <button
          onClick={handleLogout}
          className="nav-logout-btn"
        >
          Cerrar sesión
        </button>
      </div>
    </nav>
  );
}