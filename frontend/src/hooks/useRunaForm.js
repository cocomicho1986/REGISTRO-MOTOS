// frontend/src/hooks/useRunaForm.js
import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../services/api';

const validateSingleField = (fieldName, value) => {
  switch (fieldName) {
    case 'nombre':
      if (!value || !value.trim()) return 'El nombre es obligatorio';
      if (value.trim().length < 2) return 'El nombre debe tener al menos 2 caracteres';
      if (value.length > 100) return 'El nombre no puede superar los 100 caracteres';
      return null;
    case 'lugar':
      if (value && value.length > 150) return 'El lugar no puede superar los 150 caracteres';
      return null;
    case 'calidad':
      if (value && value.length > 50) return 'La calidad no puede superar los 50 caracteres';
      return null;
    default:
      return null;
  }
};

const validateForm = (runa) => {
  const errors = {};
  Object.keys(runa).forEach(field => {
    if (field !== 'imagen') {
      const error = validateSingleField(field, runa[field]);
      if (error != null) errors[field] = error;
    }
  });
  return errors;
};

export default function useRunaForm() {
  const [runa, setRuna] = useState({
    nombre: '',
    lugar: '',
    piso: 1,
    sub: 'pre-boss',
    calidad: '',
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
      const cargarRuna = async () => {
        try {
          const res = await api.get(`/runas/${id}`);
          if (res.data) {
            setRuna({
              ...res.data,
              piso: res.data.piso || 1,
              sub: res.data.sub || 'pre-boss',
              imagen: typeof res.data.imagen === 'string' ? res.data.imagen : null
            });
          } else {
            alert('La runa no fue encontrada.');
            navigate('/admin/runas');
          }
        } catch (err) {
          console.error('Error al cargar runa:', err);
          alert('No se pudo cargar la runa o el ID es inválido.');
          navigate('/admin/runas');
        } finally {
          setInitialLoading(false);
        }
      };
      cargarRuna();
    }
  }, [id, navigate]);

  const handleChange = (e) => {
    const { name, value, type, files } = e.target;

    if (type === 'file' && files && files[0]) {
      const file = files[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        setRuna(prev => ({ ...prev, [name]: reader.result }));
      };
      reader.readAsDataURL(file);
    } else {
      const parsedValue = name === 'piso' ? Number(value) : value;
      setRuna(prev => ({ ...prev, [name]: parsedValue }));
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
    setRuna(prev => ({ ...prev, imagen: null }));
    const fileInput = document.querySelector('input[name="imagen"]');
    if (fileInput) fileInput.value = '';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const errors = validateForm(runa);
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      setLoading(false);
      const firstErrorField = Object.keys(errors)[0];
      document.querySelector(`[name="${firstErrorField}"]`)?.focus();
      return;
    }

    try {
      if (id) {
        await api.put(`/runas/${id}`, runa);
      } else {
        await api.post('/runas', runa);
      }
      navigate('/admin/runas');
    } catch (err) {
      console.error('Error al guardar runa:', err);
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
    navigate('/admin/runas');
  };

  return {
    runa,
    setRuna,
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