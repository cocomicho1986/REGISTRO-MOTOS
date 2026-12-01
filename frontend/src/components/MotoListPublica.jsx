// frontend/src/components/MotoListPublica.jsx
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import '../assets/styles/components/motoListPublica.css';

export default function MotoListPublica() {
  const [motos, setMotos] = useState([]);
  const [busqueda, setBusqueda] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const cargarMotos = async () => {
      setLoading(true);
      try {
        const res = await api.get('/motos', {
          params: { busqueda: busqueda.trim() || undefined },
        });
        setMotos(res.data.motos || []);
      } catch (err) {
        console.error('Error al cargar motos:', err);
        setMotos([]);
      } finally {
        setLoading(false);
      }
    };
    cargarMotos();
  }, [busqueda]);

  return (
    <div className="moto-list-publica-container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
        <Link to="/" className="login-link">← Volver al Menú Principal</Link>
        <Link to="/login" className="login-link">🔐 Iniciar sesión (modo administrador)</Link>
      </div>

      <h2 className="moto-list-publica-title">Motos reclamadas</h2>
      
      <div className="search-container-publica">
        <input
          type="text"
          placeholder="Buscar por dominio, marca, modelo o tipo..."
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
                  <th>Dominio</th>
                  <th>Marca</th>
                  <th>Modelo</th>
                  <th>Tipo</th>
                  <th>Imagen</th>
                </tr>
              </thead>
              <tbody>
                {motos.length > 0 ? (
                  motos.map(moto => (
                    <tr key={moto.id}>
                      <td data-label="Dominio">{moto.dominio || '—'}</td>
                      <td data-label="Marca">{moto.marca || '—'}</td>
                      <td data-label="Modelo">{moto.modelo || '—'}</td>
                      <td data-label="Tipo">{moto.tipo || '—'}</td>
                      
                      <td data-label="Imagen" style={{ textAlign: 'center' }}>
                        {moto.imagen ? (
                          <img 
                            src={moto.imagen} 
                            alt={`Moto ${moto.dominio}`} 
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
                    <td colSpan="5" className="table-empty-publica">No hay motos registradas.</td>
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