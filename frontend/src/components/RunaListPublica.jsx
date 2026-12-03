// frontend/src/components/RunaListPublica.jsx
import { Link } from 'react-router-dom';
import useRunas from '../hooks/useRunas';
import '../assets/styles/components/motoListPublica.css';

export default function RunaListPublica() {
  const { runas, busqueda, setBusqueda, loading } = useRunas();

  return (
    <div className="moto-list-publica-container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
        <Link to="/" className="login-link">← Volver al Menú Principal</Link>
        <Link to="/login" className="login-link">🔐 Iniciar sesión (modo administrador)</Link>
      </div>

      <h2 className="moto-list-publica-title">Runas de Caryll</h2>
      
      <div className="search-container-publica">
        <input
          type="text"
          placeholder="Buscar por nombre, lugar, piso, sub o calidad..."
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
                  <th>Calidad</th>
                  <th>Imagen</th>
                </tr>
              </thead>
              <tbody>
                {runas.length > 0 ? (
                  runas.map(runa => (
                    <tr key={runa.id}>
                      <td data-label="Nombre">{runa.nombre || '—'}</td>
                      <td data-label="Lugar">{runa.lugar || '—'}</td>
                      <td data-label="Piso">{runa.piso ?? '—'}</td>
                      <td data-label="Sub">{runa.sub || '—'}</td>
                      <td data-label="Calidad">{runa.calidad || '—'}</td>
                      <td data-label="Imagen" style={{ textAlign: 'center' }}>
                        {runa.imagen ? (
                          <img 
                            src={runa.imagen} 
                            alt={`Runa ${runa.nombre}`} 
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
                    <td colSpan="6" className="table-empty-publica">No hay runas registradas.</td>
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