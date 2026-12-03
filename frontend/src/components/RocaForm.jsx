// frontend/src/components/RocaForm.jsx
import useRocaForm from '../hooks/useRocaForm';
import '../assets/styles/components/motoForm.css';

const NOMBRES_ROCA = ['roca', 'bloque', 'identica', 'fragmento'];
const PISOS = Array.from({ length: 5 }, (_, i) => i + 1);
const SUBS = ['pre-boss', 'boss', 'bonus'];

export default function RocaForm() {
  const {
    roca,
    loading,
    initialLoading,
    error,
    id,
    handleChange,
    handleSubmit,
    handleCancel,
    formErrors,
    handleFieldValidation,
    handleRemoveImage
  } = useRocaForm();

  if (initialLoading && id) {
    return <div className="loading-message">Cargando roca...</div>;
  }

  const handleInputChange = (e) => {
    handleChange(e);
    handleFieldValidation(e.target.name, e.target.value);
  };

  return (
    <div className="moto-form-container">
      <h2 className="moto-form-title">
        {id ? '✏️ Editar Roca' : '➕ Agregar Roca'}
      </h2>
      
      {error && <p className="form-error">{error}</p>}
      
      <form onSubmit={handleSubmit}>
        <div className="form-grid">
          <div className="form-group">
            <label className="form-label">Nombre *:</label>
            <select
              name="nombre"
              value={roca.nombre || NOMBRES_ROCA[0]}
              onChange={handleInputChange}
              className={`form-input ${formErrors.nombre ? 'error' : ''}`}
            >
              {NOMBRES_ROCA.map((item) => (
                <option key={item} value={item}>
                  {item.charAt(0).toUpperCase() + item.slice(1)}
                </option>
              ))}
            </select>
            {formErrors.nombre && <span className="error-message">{formErrors.nombre}</span>}
          </div>

          <div className="form-group">
            <label className="form-label">Lugar / Glifo *:</label>
            <input
              name="lugar"
              placeholder="Ej: Cáliz de Pthumeru Ihyll (glifo: by68zgaj)"
              value={roca.lugar || ''}
              onChange={handleInputChange}
              required
              maxLength={150}
              minLength={2}
              className={`form-input ${formErrors.lugar ? 'error' : ''}`}
            />
            {formErrors.lugar && <span className="error-message">{formErrors.lugar}</span>}
          </div>

          <div className="form-group">
            <label className="form-label">Piso (1 a 5):</label>
            <select
              name="piso"
              value={roca.piso || 1}
              onChange={handleChange}
              className="form-input"
            >
              {PISOS.map((num) => (
                <option key={num} value={num}>{num}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Sub:</label>
            <select
              name="sub"
              value={roca.sub || 'pre-boss'}
              onChange={handleChange}
              className="form-input"
            >
              {SUBS.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>

          <div className="form-group image-group">
            <label className="form-label">Imagen de la Roca:</label>
            <input
              type="file"
              name="imagen"
              accept="image/*"
              onChange={handleChange}
              className="form-input"
            />
            
            {roca.imagen && (
              <div className="image-preview-container">
                <img 
                  src={roca.imagen} 
                  alt="Vista previa de la roca" 
                  className="image-preview" 
                />
                <button 
                  type="button" 
                  onClick={handleRemoveImage} 
                  className="btn-remove-image"
                >
                  🗑️ Eliminar imagen
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="form-actions">
          <button type="submit" disabled={loading} className="btn-submit">
            {id ? 'Actualizar' : 'Guardar'}
          </button>
          <button type="button" onClick={handleCancel} className="btn-cancel">
            Cancelar
          </button>
        </div>
      </form>
    </div>
  );
}