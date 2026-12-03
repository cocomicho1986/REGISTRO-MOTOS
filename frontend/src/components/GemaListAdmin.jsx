// frontend/src/components/GemaListAdmin.jsx
import { useNavigate } from 'react-router-dom';
import Navbar from './Navbar';
import useGemas from '../hooks/useGemas';
import '../assets/styles/components/motoListAdmin.css';

export default function GemaListAdmin() {
  const navigate = useNavigate();
  const { gemas, busqueda, setBusqueda, loading, borrarGema, resetearTablaGemas } = useGemas();

  const handleCrear = () => navigate('/admin/gemas/nueva');
  const handleEditar = (id) => navigate(`/admin/gemas/editar/${id}`);
  const handleBorrar = async (id) => await borrarGema(id);

  return (
    <div className="moto-list-container">
      <Navbar />
      
      <div className="moto-list-header">
        <h2 className="moto-list-title">Gestión de Gemas (Admin)</h2>
        <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
          <button onClick={resetearTablaGemas} className="btn-reset-peligroso">💥 Restaurar tabla</button>
          <button onClick={handleCrear} className="btn-agregar-moto">+ Agregar Gema</button>
        </div>
      </div>

      <div className="search-container">
        <input
          type="text"
          placeholder="Buscar por nombre, lugar, piso, forma, física, calidad o efecto..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          className="search-input"
        />
      </div>

      <div className="moto-table-container">
        {loading ? (
          <p style={{ padding: '20px', textAlign: 'center' }}>Cargando...</p>
        ) : (
          <div className="moto-table-wrapper">
            <table className="moto-table">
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
                  <th>Acciones</th>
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
                      <td data-label="Acciones">
                        <button onClick={() => handleEditar(gema.id)} className="btn-accion btn-editar" title="Editar">✏️</button>
                        <button onClick={() => handleBorrar(gema.id)} className="btn-accion btn-borrar" title="Borrar">🗑️</button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="10" className="table-empty">No hay gemas registradas.</td>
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