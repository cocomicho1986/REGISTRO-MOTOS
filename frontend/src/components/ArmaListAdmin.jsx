// frontend/src/components/ArmaListAdmin.jsx
import { useNavigate } from 'react-router-dom';
import Navbar from './Navbar';
import useArmas from '../hooks/useArmas';
import '../assets/styles/components/motoListAdmin.css';

export default function ArmaListAdmin() {
  const navigate = useNavigate();
  const { armas, busqueda, setBusqueda, loading, borrarArma, resetearTablaArmas } = useArmas();

  const handleCrear = () => navigate('/admin/armas/nueva');
  const handleEditar = (id) => navigate(`/admin/armas/editar/${id}`);
  const handleBorrar = async (id) => await borrarArma(id);

  return (
    <div className="moto-list-container">
      <Navbar />
      
      <div className="moto-list-header">
        <h2 className="moto-list-title">Gestión de Armas (Admin)</h2>
        <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
          <button onClick={resetearTablaArmas} className="btn-reset-peligroso">💥 Restaurar tabla</button>
          <button onClick={handleCrear} className="btn-agregar-moto">+ Agregar Arma</button>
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
                      <td data-label="Acciones">
                        <button onClick={() => handleEditar(arma.id)} className="btn-accion btn-editar" title="Editar">✏️</button>
                        <button onClick={() => handleBorrar(arma.id)} className="btn-accion btn-borrar" title="Borrar">🗑️</button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="table-empty">No hay armas registradas.</td>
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