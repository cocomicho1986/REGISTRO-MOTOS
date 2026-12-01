// frontend/src/components/GemaForm.jsx
import useGemaForm from '../hooks/useGemaForm';
import '../assets/styles/components/motoForm.css';

const FORMAS = ['Radial', 'Triangular', 'Menguada', 'Circular', 'Sin forma'];
const CALIDADES = Array.from({ length: 20 }, (_, i) => i + 1);

export default function GemaForm() {
  const {
    gema,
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
  } = useGemaForm();

  if (initialLoading && id) {
    return <div className="loading-message">Cargando gema...</div>;
  }

  const handleInputChange = (e) => {
    handleChange(e);
    handleFieldValidation(e.target.name, e.target.value);
  };

  return (
    <div className="moto-form-container">
      <h2 className="moto-form-title">
        {id ? '✏️ Editar Gema' : '➕ Agregar Gema'}
      </h2>
      
      {error && <p className="form-error">{error}</p>}
      
      <form onSubmit={handleSubmit}>
        <div className="form-grid">
          <div className="form-group">
            <label className="form-label">Lugar / Glifo *:</label>
            <input
              name="lugar"
              placeholder="Ej: Cáliz de Pthumeru Ihyll (glifo: by68zgaj)"
              value={gema.lugar || ''}
              onChange={handleInputChange}
              required
              maxLength={150}
              minLength={2}
              className={`form-input ${formErrors.lugar ? 'error' : ''}`}
            />
            {formErrors.lugar && <span className="error-message">{formErrors.lugar}</span>}
          </div>

          <div className="form-group">
            <label className="form-label">Forma:</label>
            <select
              name="forma"
              value={gema.forma}
              onChange={handleChange}
              className="form-input"
            >
              {FORMAS.map((f) => (
                <option key={f} value={f}>{f}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Física:</label>
            <select
              name="fisica"
              value={gema.fisica}
              onChange={handleChange}
              className="form-input"
            >
              <option value="Si">Si</option>
              <option value="No">No</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Calidad (1 a 20):</label>
            <select
              name="calidad"
              value={gema.calidad}
              onChange={handleChange}
              className="form-input"
            >
              {CALIDADES.map((num) => (
                <option key={num} value={num}>{num}</option>
              ))}
            </select>
          </div>

          <div className="form-group image-group">
            <label className="form-label">Imagen de la Gema:</label>
            <input
              type="file"
              name="imagen"
              accept="image/*"
              onChange={handleChange}
              className="form-input"
            />
            
            {gema.imagen && (
              <div className="image-preview-container">
                <img 
                  src={gema.imagen} 
                  alt="Vista previa de la gema" 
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