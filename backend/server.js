const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Datos en memoria para demostración
let items = [
  { id: 1, name: 'Item 1', description: 'Este es el item 1' },
  { id: 2, name: 'Item 2', description: 'Este es el item 2' },
  { id: 3, name: 'Item 3', description: 'Este es el item 3' }
];

// Rutas API
// GET todos los items
app.get('/api/items', (req, res) => {
  res.json(items);
});

// GET un solo item por ID
app.get('/api/items/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const item = items.find(i => i.id === id);
  if (item) {
    res.json(item);
  } else {
    res.status(404).json({ message: 'Item no encontrado' });
  }
});

// POST crear nuevo item
app.post('/api/items', (req, res) => {
  const { name, description } = req.body;
  if (!name || !description) {
    return res.status(400).json({ message: 'Nombre y descripción son requeridos' });
  }
  const newItem = {
    id: items.length > 0 ? items[items.length - 1].id + 1 : 1,
    name,
    description
  };
  items.push(newItem);
  res.status(201).json(newItem);
});

// PUT actualizar item
app.put('/api/items/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const { name, description } = req.body;
  const index = items.findIndex(i => i.id === id);
  
  if (index !== -1) {
    items[index] = { ...items[index], name, description };
    res.json(items[index]);
  } else {
    res.status(404).json({ message: 'Item no encontrado' });
  }
});

// DELETE borrar item
app.delete('/api/items/:id', (req, res) => {
  const id = parseInt(req.params.id);
  items = items.filter(i => i.id !== id);
  res.json({ message: 'Item eliminado correctamente' });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor Express corriendo en el puerto ${PORT}`);
});
