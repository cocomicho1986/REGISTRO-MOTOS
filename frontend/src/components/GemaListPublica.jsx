// frontend/src/components/GemaListPublica.jsx
import { Link } from 'react-router-dom';
import useGemas from '../hooks/useGemas';
import '../assets/styles/components/motoListPublica.css';

export default function GemaListPublica() {
  const { gemas, busqueda, setBusqueda, loading } = useGemas();

  return (
    <div className="moto-list-publica-container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
        <Link to="/" className="login-link">← Volver al Menú Principal</Link>
        <Link to="/login" className="login-link">🔐 Iniciar sesión (modo administrador)</Link>
      </div>

      <h2 className="moto-list-publica-title">Gemas Sangrientas</h2>
      
      <div className="search-container-publica">
        <input
          type="text"
          placeholder="Buscar por lugar, forma, física o calidad..."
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
                  <th>Lugar</th>
                  <th>Forma</th>
                  <th>Física</th>
                  <th>Calidad</th>
                  <th>Imagen</th>
                </tr>
              </thead>
              <tbody>
                {gemas.length > 0 ? (
                  gemas.map(gema => (
                    <tr key={gema.id}>
                      <td data-label="Lugar">{gema.lugar || '—'}</td>
                      <td data-label="Forma">{gema.forma || '—'}</td>
                      <td data-label="Física">{gema.fisica || '—'}</td>
                      <td data-label="Calidad">{gema.calidad ?? '—'}</td>
                      <td data-label="Imagen" style={{ textAlign: 'center' }}>
                        {gema.imagen ? (
                          <img 
                            src={gema.imagen} 
                            alt={`Gema ${gema.forma}`} 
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
                    <td colSpan="5" className="table-empty-publica">No hay gemas registradas.</td>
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