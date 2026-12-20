import React from 'react'

const ItemCard = ({ item, onDelete, onEdit }) => {
  return (
    <div className="item-card">
      <h3>{item.name}</h3>
      <p>{item.description}</p>
      <div style={{ display: 'flex', gap: '0.5rem' }}>
        <button
          onClick={onEdit}
          style={{ backgroundColor: '#646cff', color: 'white' }}
        >
          Editar
        </button>
        <button
          onClick={onDelete}
          style={{ backgroundColor: '#ff6b6b', color: 'white' }}
        >
          Eliminar
        </button>
      </div>
    </div>
  )
}

export default ItemCard
