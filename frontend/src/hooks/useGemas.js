// frontend/src/hooks/useGemas.js
import { useState, useEffect, useCallback } from 'react';
import api from '../services/api';

export default function useGemas() {
  const [gemas, setGemas] = useState([]);
  const [busqueda, setBusqueda] = useState('');
  const [loading, setLoading] = useState(false);

  const cargarGemas = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.get('/gemas', {
        params: { busqueda: busqueda.trim() || undefined },
      });
      setGemas(res.data.gemas || []);
    } catch (err) {
      console.error('Error al cargar gemas:', err);
      setGemas([]);
    } finally {
      setLoading(false);
    }
  }, [busqueda]);

  const borrarGema = async (id) => {
    if (window.confirm('¿Borrar esta gema?')) {
      try {
        await api.delete(`/gemas/${id}`);
        cargarGemas();
        return true;
      } catch {
        alert('Error al borrar la gema');
        return false;
      }
    }
    return false;
  };

  const resetearTablaGemas = async () => {
    const texto = prompt(
      '⚠️ ¡ATENCIÓN! Se borrarán TODAS las gemas.\n' +
      'Escribe "REINICIAR" para confirmar:'
    );
    if (texto === 'REINICIAR') {
      try {
        setLoading(true);
        await api.post('/gemas/reset');
        alert('✅ ¡Listo! La tabla de gemas está vacía. El próximo ID será 1.');
        setBusqueda('');
        setTimeout(() => {
          cargarGemas();
        }, 100);
      } catch {
        alert('❌ Error: no se pudo reiniciar la tabla de gemas.');
      } finally {
        setLoading(false);
      }
    } else {
      alert('Acción cancelada.');
    }
  };

  useEffect(() => {
    cargarGemas();
  }, [cargarGemas]);

  return {
    gemas,
    busqueda,
    setBusqueda,
    loading,
    cargarGemas,
    borrarGema,
    resetearTablaGemas
  };
}