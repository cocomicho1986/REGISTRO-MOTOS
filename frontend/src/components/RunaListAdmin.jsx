// frontend/src/components/RunaListAdmin.jsx
import { useNavigate } from 'react-router-dom';
import Navbar from './Navbar';
import useRunas from '../hooks/useRunas';
import '../assets/styles/components/motoListAdmin.css';

export default function RunaListAdmin() {
  const navigate = useNavigate();
  const { runas, busqueda, setBusqueda, loading, borrarRuna, resetearTablaRunas } = useRunas();

  const handleCrear = () => navigate('/admin/runas/nueva');
  const handleEditar = (id) => navigate(`/admin/runas/editar/${id}`);
  const handleBorrar = async (id) => await borrarRuna(id);

  return (
    <div className="moto-list-container">
      <Navbar />
      
      <div className="moto-list-header">
        <h2 className="moto-list-title">Gestión de Runas (Admin)</h2>
        <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
          <button onClick={resetearTablaRunas} className="btn-reset-peligroso">💥 Restaurar tabla</button>
          <button onClick={handleCrear} className="btn-agregar-moto">+ Agregar Runa</button>
        </div>
      </div>

      <div className="search-container">
        <input
          type="text"
          placeholder="Buscar por nombre, lugar, piso, sub o calidad..."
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
                  <th>Calidad</th>
                  <th>Imagen</th>
                  <th>Acciones</th>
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
                      <td data-label="Acciones">
                        <button onClick={() => handleEditar(runa.id)} className="btn-accion btn-editar" title="Editar">✏️</button>
                        <button onClick={() => handleBorrar(runa.id)} className="btn-accion btn-borrar" title="Borrar">🗑️</button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="7" className="table-empty">No hay runas registradas.</td>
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