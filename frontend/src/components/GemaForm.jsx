// frontend/src/components/GemaForm.jsx
import useGemaForm from '../hooks/useGemaForm';
import '../assets/styles/components/motoForm.css';

const NOMBRES_CALIZ = [
  'Caliz aflijido Loran',
  'Pthumero ihil',
  'Loran inferior',
  // Descomentá y completá acá los 15 cálices restantes:
   'Caliz de pthumeru central',
   'Cáliz de Pthumeru inferior',
   'Cáliz de trastumba',
   'Cáliz de trastumba inferior',
   'Cáliz profanado',
   'Cáliz raíz del afligido Loran',
   'Cáliz raíz del afligido Loran inferior',
   'Cáliz raíz de Loran inferior siniestro',
   'Cáliz raíz de Pthumeru',
   'Cáliz raíz de Pthumeru central',
   'Cáliz raíz de Pthumeru Ihil',
   'Cáliz raíz de Pthumeru Ihil siniestro',
   'Caliz raiz de Pthumeru inferior',
   'Caliz raiz de Pthumeru inferior siniestro',
   'Caliz raiz de trastumba',
   'Caliz raiz de trastumba inferior',
   'Caliz raiz de trastumba siniestro',
   'Caliz raiz maldito y profanado',
   'Gran caliz de Isz',
   'Gran caliz de Isz siniestro',
   'Gran caliz de Pthumeru Ihil',
];

const PISOS = [1, 2, 3, 4, 5];
const FORMAS = ['Radial', 'Triangular', 'Menguada', 'Circular', 'Sin forma'];
const EFECTOS = ['avezado', 'ataque', 'curacion', 'veneno', 'otro'];
const CALIDADES = Array.from({ length: 20 }, (_, i) => i + 1);
const SUBS = ['pre-boss', 'boss', 'bonus'];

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
            <label className="form-label">Nombre *:</label>
            <select
              name="nombre"
              value={gema.nombre || NOMBRES_CALIZ[0]}
              onChange={handleInputChange}
              className={`form-input ${formErrors.nombre ? 'error' : ''}`}
            >
              {NOMBRES_CALIZ.map((caliz) => (
                <option key={caliz} value={caliz}>{caliz}</option>
              ))}
            </select>
            {formErrors.nombre && <span className="error-message">{formErrors.nombre}</span>}
          </div>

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
            <label className="form-label">Piso (1 a 5):</label>
            <select
              name="piso"
              value={gema.piso || 1}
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
              value={gema.sub || 'pre-boss'}
              onChange={handleChange}
              className="form-input"
            >
              {SUBS.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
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

          <div className="form-group">
            <label className="form-label">Efecto:</label>
            <select
              name="efecto"
              value={gema.efecto}
              onChange={handleChange}
              className="form-input"
            >
              {EFECTOS.map((ef) => (
                <option key={ef} value={ef}>
                  {ef.charAt(0).toUpperCase() + ef.slice(1)}
                </option>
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