import React, { useState, useEffect } from 'react'
import axios from 'axios'
import ItemForm from './components/ItemForm'
import ItemList from './components/ItemList'

function App() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [formData, setFormData] = useState({ name: '', description: '' })
  const [editingId, setEditingId] = useState(null)

  // Cargar items desde la API al montar
  useEffect(() => {
    fetchItems()
  }, [])

  const fetchItems = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/items')
      setItems(response.data)
      setLoading(false)
    } catch (error) {
      console.error('Error al cargar items:', error)
      setLoading(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    try {
      if (editingId) {
        // Actualizar item existente
        await axios.put(`http://localhost:5000/api/items/${editingId}`, formData)
        setItems(prev => prev.map(item => item.id === editingId ? { ...item, ...formData } : item))
        setEditingId(null)
      } else {
        // Crear nuevo item
        const response = await axios.post('http://localhost:5000/api/items', formData)
        setItems(prev => [...prev, response.data])
      }
      setFormData({ name: '', description: '' })
    } catch (error) {
      console.error('Error al guardar:', error)
    }
  }

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/items/${id}`)
      setItems(prev => prev.filter(item => item.id !== id))
    } catch (error) {
      console.error('Error al eliminar:', error)
    }
  }

  const handleEdit = (id) => {
    const item = items.find(i => i.id === id)
    if (item) {
      setFormData({ name: item.name, description: item.description })
      setEditingId(id)
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  if (loading) {
    return <div>Cargando...</div>
  }

  return (
    <div className="app">
      <h1>API REST con Express y React</h1>
      
      <div className="form-section">
        <h2>{editingId ? 'Editar Item' : 'Nuevo Item'}</h2>
        <form onSubmit={handleSubmit} className="form-card">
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
              onClick={() => {
                setEditingId(null)
                setFormData({ name: '', description: '' })
              }}
            >
              Cancelar
            </button>
          )}
        </form>
      </div>

      <div className="item-section">
        <h2>Items ({items.length})</h2>
        <ItemList
          items={items}
          onDelete={handleDelete}
          onEdit={handleEdit}
        />
      </div>
    </div>
  )
}

export default App
