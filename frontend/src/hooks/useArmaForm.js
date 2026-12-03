// frontend/src/hooks/useArmaForm.js
import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../services/api';

const validateSingleField = (fieldName, value) => {
  switch (fieldName) {
    case 'nombre':
      if (!value || !value.trim()) return 'El nombre del arma es obligatorio';
      if (value.trim().length < 2) return 'El nombre debe tener al menos 2 caracteres';
      if (value.length > 100) return 'El nombre no puede superar los 100 caracteres';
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

const validateForm = (arma) => {
  const errors = {};
  Object.keys(arma).forEach(field => {
    if (field !== 'imagen') {
      const error = validateSingleField(field, arma[field]);
      if (error != null) errors[field] = error;
    }
  });
  return errors;
};

export default function useArmaForm() {
  const [arma, setArma] = useState({
    nombre: '',
    lugar: '',
    piso: 1,
    sub: 'pre-boss',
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
      const cargarArma = async () => {
        try {
          const res = await api.get(`/armas/${id}`);
          if (res.data) {
            setArma({
              ...res.data,
              nombre: res.data.nombre || '',
              piso: res.data.piso || 1,
              sub: res.data.sub || 'pre-boss',
              imagen: typeof res.data.imagen === 'string' ? res.data.imagen : null
            });
          } else {
            alert('El arma no fue encontrada.');
            navigate('/admin/armas');
          }
        } catch (err) {
          console.error('Error al cargar arma:', err);
          alert('No se pudo cargar el arma o el ID es inválido.');
          navigate('/admin/armas');
        } finally {
          setInitialLoading(false);
        }
      };
      cargarArma();
    }
  }, [id, navigate]);

  const handleChange = (e) => {
    const { name, value, type, files } = e.target;

    if (type === 'file' && files && files[0]) {
      const file = files[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        setArma(prev => ({ ...prev, [name]: reader.result }));
      };
      reader.readAsDataURL(file);
    } else {
      const parsedValue = name === 'piso' ? Number(value) : value;
      setArma(prev => ({ ...prev, [name]: parsedValue }));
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
    setArma(prev => ({ ...prev, imagen: null }));
    const fileInput = document.querySelector('input[name="imagen"]');
    if (fileInput) fileInput.value = '';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const errors = validateForm(arma);
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      setLoading(false);
      const firstErrorField = Object.keys(errors)[0];
      document.querySelector(`[name="${firstErrorField}"]`)?.focus();
      return;
    }

    try {
      if (id) {
        await api.put(`/armas/${id}`, arma);
      } else {
        await api.post('/armas', arma);
      }
      navigate('/admin/armas');
    } catch (err) {
      console.error('Error al guardar arma:', err);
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
    navigate('/admin/armas');
  };

  return {
    arma,
    setArma,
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