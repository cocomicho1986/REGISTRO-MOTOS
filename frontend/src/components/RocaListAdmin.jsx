// frontend/src/components/RocaListAdmin.jsx
import { useNavigate } from 'react-router-dom';
import Navbar from './Navbar';
import useRocas from '../hooks/useRocas';
import '../assets/styles/components/motoListAdmin.css';

export default function RocaListAdmin() {
  const navigate = useNavigate();
  const { rocas, busqueda, setBusqueda, loading, borrarRoca, resetearTablaRocas } = useRocas();

  const handleCrear = () => navigate('/admin/rocas/nueva');
  const handleEditar = (id) => navigate(`/admin/rocas/editar/${id}`);
  const handleBorrar = async (id) => await borrarRoca(id);

  return (
    <div className="moto-list-container">
      <Navbar />
      
      <div className="moto-list-header">
        <h2 className="moto-list-title">Gestión de Rocas (Admin)</h2>
        <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
          <button onClick={resetearTablaRocas} className="btn-reset-peligroso">💥 Restaurar tabla</button>
          <button onClick={handleCrear} className="btn-agregar-moto">+ Agregar Roca</button>
        </div>
      </div>

      <div className="search-container">
        <input
          type="text"
          placeholder="Buscar por nombre, lugar, piso o sub..."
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
                  <th>Imagen</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {rocas.length > 0 ? (
                  rocas.map(roca => (
                    <tr key={roca.id}>
                      <td data-label="Nombre">{roca.nombre || '—'}</td>
                      <td data-label="Lugar">{roca.lugar || '—'}</td>
                      <td data-label="Piso">{roca.piso ?? '—'}</td>
                      <td data-label="Sub">{roca.sub || '—'}</td>
                      <td data-label="Imagen" style={{ textAlign: 'center' }}>
                        {roca.imagen ? (
                          <img 
                            src={roca.imagen} 
                            alt={`Roca ${roca.nombre}`} 
                            className="moto-thumbnail" 
                          />
                        ) : (
                          <span className="no-image-text">Sin imagen</span>
                        )}
                      </td>
                      <td data-label="Acciones">
                        <button onClick={() => handleEditar(roca.id)} className="btn-accion btn-editar" title="Editar">✏️</button>
                        <button onClick={() => handleBorrar(roca.id)} className="btn-accion btn-borrar" title="Borrar">🗑️</button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="table-empty">No hay rocas registradas.</td>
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