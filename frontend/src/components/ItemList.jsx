import React from 'react'
import ItemCard from './ItemCard'

const ItemList = ({ items, onDelete, onEdit }) => {
  return (
    <div className="item-list">
      {items.map((item) => (
        <ItemCard
          key={item.id}
          item={item}
          onDelete={() => onDelete(item.id)}
          onEdit={() => onEdit(item.id)}
        />
      ))}
    </div>
  )
}

export default ItemList
