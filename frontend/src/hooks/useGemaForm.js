// frontend/src/hooks/useGemaForm.js
import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../services/api';

const validateSingleField = (fieldName, value) => {
  switch (fieldName) {
    case 'nombre':
      if (!value || !value.trim()) return 'El nombre del cáliz es obligatorio';
      return null;
    case 'lugar':
      if (!value || !value.trim()) return 'El lugar o glifo es obligatorio';
      if (value.trim().length < 2) return 'El lugar debe tener al menos 2 caracteres';
      if (value.length > 150) return 'El lugar no puede superar los 150 caracteres';
      return null;
    default:
      return null;
  }
};

const validateForm = (gema) => {
  const errors = {};
  Object.keys(gema).forEach(field => {
    if (field !== 'imagen') {
      const error = validateSingleField(field, gema[field]);
      if (error != null) errors[field] = error;
    }
  });
  return errors;
};

export default function useGemaForm() {
  const [gema, setGema] = useState({
    nombre: 'Caliz aflijido Loran',
    lugar: '',
    piso: 1,
    sub: 'pre-boss', // <-- 1. AGREGADO ACÁ (valor por defecto al crear)
    forma: 'Radial',
    fisica: 'Si',
    calidad: 1,
    efecto: 'avezado',
    imagen: null
  });

  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(false);
  const [error, setError] = useState('');
  const [formErrors, setFormErrors] = useState({});
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    if (id) {
      setInitialLoading(true);
      const cargarGema = async () => {
        try {
          const res = await api.get(`/gemas/${id}`);
          if (res.data) {
            setGema({
              ...res.data,
              nombre: res.data.nombre || 'Caliz aflijido Loran',
              piso: res.data.piso || 1,
              sub: res.data.sub || 'pre-boss', // <-- 2. AGREGADO ACÁ (al cargar para editar)
              forma: res.data.forma || 'Radial',
              fisica: res.data.fisica || 'Si',
              calidad: res.data.calidad || 1,
              efecto: res.data.efecto || 'avezado',
              imagen: typeof res.data.imagen === 'string' ? res.data.imagen : null
            });
          } else {
            alert('La gema no fue encontrada.');
            navigate('/admin/gemas');
          }
        } catch (err) {
          console.error('Error al cargar gema:', err);
          alert('No se pudo cargar la gema o el ID es inválido.');
          navigate('/admin/gemas');
        } finally {
          setInitialLoading(false);
        }
      };
      cargarGema();
    }
  }, [id, navigate]);

  const handleChange = (e) => {
    const { name, value, type, files } = e.target;

    if (type === 'file' && files && files[0]) {
      const file = files[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        setGema(prev => ({ ...prev, [name]: reader.result }));
      };
      reader.readAsDataURL(file);
    } else {
      const parsedValue = (name === 'calidad' || name === 'piso') ? Number(value) : value;
      setGema(prev => ({ ...prev, [name]: parsedValue }));
    }

    if (formErrors[name]) {
      setFormErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleFieldValidation = (fieldName, value) => {
    const error = validateSingleField(fieldName, value);
    setFormErrors(prev => ({ ...prev, [fieldName]: error }));
    return error;
  };

  const handleRemoveImage = () => {
    setGema(prev => ({ ...prev, imagen: null }));
    const fileInput = document.querySelector('input[name="imagen"]');
    if (fileInput) fileInput.value = '';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const errors = validateForm(gema);
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      setLoading(false);
      const firstErrorField = Object.keys(errors)[0];
      document.querySelector(`[name="${firstErrorField}"]`)?.focus();
      return;
    }

    try {
      if (id) {
        await api.put(`/gemas/${id}`, gema);
      } else {
        await api.post('/gemas', gema);
      }
      navigate('/admin/gemas');
    } catch (err) {
      console.error('Error al guardar gema:', err);
      if (err.response?.data?.error) {
        setError(err.response.data.error);
      } else {
        setError('Error al guardar. Verifica los datos.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    navigate('/admin/gemas');
  };

  return {
    gema,
    setGema,
    loading,
    initialLoading,
    error,
    id,
    handleChange,
    handleRemoveImage,
    handleSubmit,
    handleCancel,
    formErrors,
    handleFieldValidation
  };
}