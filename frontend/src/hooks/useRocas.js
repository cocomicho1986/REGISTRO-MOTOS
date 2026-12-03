// frontend/src/hooks/useRocas.js
import { useState, useEffect, useCallback } from 'react';
import api from '../services/api';

export default function useRocas() {
  const [rocas, setRocas] = useState([]);
  const [busqueda, setBusqueda] = useState('');
  const [loading, setLoading] = useState(false);

  const cargarRocas = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.get('/rocas', {
        params: { busqueda: busqueda.trim() || undefined },
      });
      setRocas(res.data.rocas || []);
    } catch (err) {
      console.error('Error al cargar rocas:', err);
      setRocas([]);
    } finally {
      setLoading(false);
    }
  }, [busqueda]);

  const borrarRoca = async (id) => {
    if (window.confirm('¿Borrar esta roca?')) {
      try {
        await api.delete(`/rocas/${id}`);
        cargarRocas();
        return true;
      } catch {
        alert('Error al borrar la roca');
        return false;
      }
    }
    return false;
  };

  const resetearTablaRocas = async () => {
    const texto = prompt(
      '⚠️ ¡ATENCIÓN! Se borrarán TODAS las rocas.\n' +
      'Escribe "REINICIAR" para confirmar:'
    );
    if (texto === 'REINICIAR') {
      try {
        setLoading(true);
        await api.post('/rocas/reset');
        alert('✅ ¡Listo! La tabla de rocas está vacía. El próximo ID será 1.');
        setBusqueda('');
        setTimeout(() => {
          cargarRocas();
        }, 100);
      } catch {
        alert('❌ Error: no se pudo reiniciar la tabla de rocas.');
      } finally {
        setLoading(false);
      }
    } else {
      alert('Acción cancelada.');
    }
  };

  useEffect(() => {
    cargarRocas();
  }, [cargarRocas]);

  return {
    rocas,
    busqueda,
    setBusqueda,
    loading,
    cargarRocas,
    borrarRoca,
    resetearTablaRocas
  };
}