import React from 'react'

const ItemForm = ({ formData, setFormData, onSubmit, editingId, handleChange }) => {
  return (
    <form onSubmit={onSubmit} className="form-card">
      <div className="form-group">
        <label htmlFor="name">Nombre:</label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
        />
      </div>
      <div className="form-group">
        <label htmlFor="description">Descripción:</label>
        <textarea
          id="description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          rows={3}
          required
        ></textarea>
      </div>
      <button type="submit" className="btn-primary">
        {editingId ? 'Actualizar' : 'Crear'}
      </button>
      {editingId && (
        <button
          type="button"
          className="btn-secondary"
          onClick={() => setFormData({ name: '', description: '' })}
        >
          Cancelar
        </button>
      )}
    </form>
  )
}

export default ItemForm
