// frontend/src/hooks/useRunas.js
import { useState, useEffect, useCallback } from 'react';
import api from '../services/api';

export default function useRunas() {
  const [runas, setRunas] = useState([]);
  const [busqueda, setBusqueda] = useState('');
  const [loading, setLoading] = useState(false);

  const cargarRunas = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.get('/runas', {
        params: { busqueda: busqueda.trim() || undefined },
      });
      setRunas(res.data.runas || []);
    } catch (err) {
      console.error('Error al cargar runas:', err);
      setRunas([]);
    } finally {
      setLoading(false);
    }
  }, [busqueda]);

  const borrarRuna = async (id) => {
    if (window.confirm('¿Borrar esta runa?')) {
      try {
        await api.delete(`/runas/${id}`);
        cargarRunas();
        return true;
      } catch {
        alert('Error al borrar la runa');
        return false;
      }
    }
    return false;
  };

  const resetearTablaRunas = async () => {
    const texto = prompt(
      '⚠️ ¡ATENCIÓN! Se borrarán TODAS las runas.\n' +
      'Escribe "REINICIAR" para confirmar:'
    );
    if (texto === 'REINICIAR') {
      try {
        setLoading(true);
        await api.post('/runas/reset');
        alert('✅ ¡Listo! La tabla de runas está vacía. El próximo ID será 1.');
        setBusqueda('');
        setTimeout(() => {
          cargarRunas();
        }, 100);
      } catch {
        alert('❌ Error: no se pudo reiniciar la tabla de runas.');
      } finally {
        setLoading(false);
      }
    } else {
      alert('Acción cancelada.');
    }
  };

  useEffect(() => {
    cargarRunas();
  }, [cargarRunas]);

  return {
    runas,
    busqueda,
    setBusqueda,
    loading,
    cargarRunas,
    borrarRuna,
    resetearTablaRunas
  };
}