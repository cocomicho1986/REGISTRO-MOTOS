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
          placeholder="Buscar por nombre, lugar, piso, forma, física, calidad o efecto..."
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
                  <th>Forma</th>
                  <th>Física</th>
                  <th>Calidad</th>
                  <th>Efecto</th>
                  <th>Imagen</th>
                </tr>
              </thead>
              <tbody>
                {gemas.length > 0 ? (
                  gemas.map(gema => (
                    <tr key={gema.id}>
                      <td data-label="Nombre">{gema.nombre || '—'}</td>
                      <td data-label="Lugar">{gema.lugar || '—'}</td>
                      <td data-label="Piso">{gema.piso ?? '—'}</td>
                      <td data-label="Sub">{gema.sub || '—'}</td>
                      <td data-label="Forma">{gema.forma || '—'}</td>
                      <td data-label="Física">{gema.fisica || '—'}</td>
                      <td data-label="Calidad">{gema.calidad ?? '—'}</td>
                      <td data-label="Efecto">{gema.efecto || '—'}</td>
                      <td data-label="Imagen" style={{ textAlign: 'center' }}>
                        {gema.imagen ? (
                          <img 
                            src={gema.imagen} 
                            alt={`Gema ${gema.nombre || gema.forma}`} 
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
                    <td colSpan="9" className="table-empty-publica">No hay gemas registradas.</td>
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