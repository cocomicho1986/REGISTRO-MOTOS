// frontend/src/components/RunaForm.jsx
import useRunaForm from '../hooks/useRunaForm';
import '../assets/styles/components/motoForm.css';

const PISOS = Array.from({ length: 5 }, (_, i) => i + 1);
const SUBS = ['pre-boss', 'boss', 'bonus'];

export default function RunaForm() {
  const {
    runa,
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
  } = useRunaForm();

  if (initialLoading && id) {
    return <div className="loading-message">Cargando runa...</div>;
  }

  const handleInputChange = (e) => {
    handleChange(e);
    handleFieldValidation(e.target.name, e.target.value);
  };

  return (
    <div className="moto-form-container">
      <h2 className="moto-form-title">
        {id ? '✏️ Editar Runa' : '➕ Agregar Runa'}
      </h2>
      
      {error && <p className="form-error">{error}</p>}
      
      <form onSubmit={handleSubmit}>
        <div className="form-grid">
          <div className="form-group">
            <label className="form-label">Nombre *:</label>
            <input
              name="nombre"
              placeholder="Ej: Metamorfosis horaria"
              value={runa.nombre || ''}
              onChange={handleInputChange}
              required
              maxLength={100}
              minLength={2}
              className={`form-input ${formErrors.nombre ? 'error' : ''}`}
            />
            {formErrors.nombre && <span className="error-message">{formErrors.nombre}</span>}
          </div>
          
          <div className="form-group">
            <label className="form-label">Lugar:</label>
            <input
              name="lugar"
              placeholder="Ej: Bosque Prohibido"
              value={runa.lugar || ''}
              onChange={handleInputChange}
              maxLength={150}
              className={`form-input ${formErrors.lugar ? 'error' : ''}`}
            />
            {formErrors.lugar && <span className="error-message">{formErrors.lugar}</span>}
          </div>

          <div className="form-group">
            <label className="form-label">Piso (1 a 5):</label>
            <select
              name="piso"
              value={runa.piso || 1}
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
              value={runa.sub || 'pre-boss'}
              onChange={handleChange}
              className="form-input"
            >
              {SUBS.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Calidad:</label>
            <input
              name="calidad"
              placeholder="Ej: +10% PS / Nivel 3"
              value={runa.calidad || ''}
              onChange={handleInputChange}
              maxLength={50}
              className={`form-input ${formErrors.calidad ? 'error' : ''}`}
            />
            {formErrors.calidad && <span className="error-message">{formErrors.calidad}</span>}
          </div>

          <div className="form-group image-group">
            <label className="form-label">Imagen de la Runa:</label>
            <input
              type="file"
              name="imagen"
              accept="image/*"
              onChange={handleChange}
              className="form-input"
            />
            
            {runa.imagen && (
              <div className="image-preview-container">
                <img 
                  src={runa.imagen} 
                  alt="Vista previa de la runa" 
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