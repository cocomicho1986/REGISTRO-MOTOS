// frontend/src/hooks/useArmas.js
import { useState, useEffect, useCallback } from 'react';
import api from '../services/api';

export default function useArmas() {
  const [armas, setArmas] = useState([]);
  const [busqueda, setBusqueda] = useState('');
  const [loading, setLoading] = useState(false);

  const cargarArmas = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.get('/armas', {
        params: { busqueda: busqueda.trim() || undefined },
      });
      setArmas(res.data.armas || []);
    } catch (err) {
      console.error('Error al cargar armas:', err);
      setArmas([]);
    } finally {
      setLoading(false);
    }
  }, [busqueda]);

  const borrarArma = async (id) => {
    if (window.confirm('¿Borrar esta arma?')) {
      try {
        await api.delete(`/armas/${id}`);
        cargarArmas();
        return true;
      } catch {
        alert('Error al borrar el arma');
        return false;
      }
    }
    return false;
  };

  const resetearTablaArmas = async () => {
    const texto = prompt(
      '⚠️ ¡ATENCIÓN! Se borrarán TODAS las armas.\n' +
      'Escribe "REINICIAR" para confirmar:'
    );
    if (texto === 'REINICIAR') {
      try {
        setLoading(true);
        await api.post('/armas/reset');
        alert('✅ ¡Listo! La tabla de armas está vacía. El próximo ID será 1.');
        setBusqueda('');
        setTimeout(() => {
          cargarArmas();
        }, 100);
      } catch {
        alert('❌ Error: no se pudo reiniciar la tabla de armas.');
      } finally {
        setLoading(false);
      }
    } else {
      alert('Acción cancelada.');
    }
  };

  useEffect(() => {
    cargarArmas();
  }, [cargarArmas]);

  return {
    armas,
    busqueda,
    setBusqueda,
    loading,
    cargarArmas,
    borrarArma,
    resetearTablaArmas
  };
}