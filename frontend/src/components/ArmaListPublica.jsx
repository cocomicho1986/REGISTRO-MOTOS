// frontend/src/components/ArmaListPublica.jsx
import { Link } from 'react-router-dom';
import useArmas from '../hooks/useArmas';
import '../assets/styles/components/motoListPublica.css';

export default function ArmaListPublica() {
  const { armas, busqueda, setBusqueda, loading } = useArmas();

  return (
    <div className="moto-list-publica-container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
        <Link to="/" className="login-link">← Volver al Menú Principal</Link>
        <Link to="/login" className="login-link">🔐 Iniciar sesión (modo administrador)</Link>
      </div>

      <h2 className="moto-list-publica-title">Armas de Cazador</h2>
      
      <div className="search-container-publica">
        <input
          type="text"
          placeholder="Buscar por nombre, lugar, piso o sub..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          className="search-input-publica"
        />
      </div>

      <div className="moto-table-container-publica">
        {loading ? (
          <p style={{ padding: '20px', textAlign: 'center' }}>Cargando...</p>
        ) : (
          <div className="moto-table-wrapper">
            <table className="moto-table-publica">
              <thead>
                <tr>
                  <th>Nombre</th>
                  <th>Lugar</th>
                  <th>Piso</th>
                  <th>Sub</th>
                  <th>Imagen</th>
                </tr>
              </thead>
              <tbody>
                {armas.length > 0 ? (
                  armas.map(arma => (
                    <tr key={arma.id}>
                      <td data-label="Nombre">{arma.nombre || '—'}</td>
                      <td data-label="Lugar">{arma.lugar || '—'}</td>
                      <td data-label="Piso">{arma.piso ?? '—'}</td>
                      <td data-label="Sub">{arma.sub || '—'}</td>
                      <td data-label="Imagen" style={{ textAlign: 'center' }}>
                        {arma.imagen ? (
                          <img 
                            src={arma.imagen} 
                            alt={`Arma ${arma.nombre}`} 
                            className="moto-thumbnail" 
                          />
                        ) : (
                          <span className="no-image-text">Sin imagen</span>
                        )}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="table-empty-publica">No hay armas registradas.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}