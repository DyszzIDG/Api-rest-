# Api-rest-

API REST con Express (Node.js) y React

## Descripción
Este proyecto es una API REST completa con:
- **Backend**: Express.js y Node.js con rutas CRUD completas
- **Frontend**: Aplicación React que consume la API

## Endpoints de la API

### GET `/api/items`
Obtiene todos los items.

### GET `/api/items/:id`
Obtiene un solo item por su ID.

### POST `/api/items`
Crea un nuevo item.
```json
{
  "name": "Nombre del item",
  "description": "Descripción del item"
}
```

### PUT `/api/items/:id`
Actualiza un item existente.

### DELETE `/api/items/:id`
Elimina un item.

## Tecnologías Utilizadas

### Backend
- Node.js
- Express.js
- CORS

### Frontend
- React
- Vite
- Axios

## Ejecución Local

### Backend
```bash
cd backend
npm install
npm run dev  # o npm start
```
Servidor en: http://localhost:5000

### Frontend
```bash
cd frontend
npm install
npm run dev
```
Aplicación en: http://localhost:5173

## Estructura del Proyecto
```
presentar/
├── backend/         # Servidor Express/Node.js
├── frontend/        # Aplicación React/Vite
├── README.md        # Este archivo
└── package.json
```