const express = require('express');
const cors = require('cors');

const app = express();

// Middlewares
app.use(express.json());   // Parsea JSON en el cuerpo de las solicitudes
app.use(cors());           // Permite solicitudes desde otros orígenes

// Datos en memoria
let posts = [
  { id: 1, nombre: "Tutorial de React", tipo: "post" },
  { id: 2, nombre: "Propuesta Temporal de TC39", tipo: "post" },
  { id: 3, nombre: "Nuevo Post", tipo: "post" }
];
let nextId = 4;

// GET: Listar todos
app.get('/api/posts', (req, res) => {
  res.json(posts);
});

// POST: Crear nuevo
app.post('/api/posts', (req, res) => {
  const { nombre, tipo } = req.body;
  if (!nombre || !tipo) {
    return res.status(400).json({ error: "Faltan campos obligatorios" });
  }
  const nuevo = { id: nextId++, nombre, tipo };
  posts.push(nuevo);
  res.status(201).json(nuevo);
});

// --- LO NUEVO ---

// PUT: Actualizar un post por ID
app.put('/api/posts/:id', (req, res) => {
  const id = parseInt(req.params.id); // Convertimos el texto de la URL a número
  const post = posts.find(p => p.id === id); // Busamos el post

  if (!post) {
    return res.status(404).json({ error: "Post no encontrado" });
  }

  // Actualizamos los datos si nos los envían, si no, dejamos el que ya estaba
  post.nombre = req.body.nombre || post.nombre;
  post.tipo = req.body.tipo || post.tipo;

  res.json(post); // Devolvemos el post ya editado
});

// DELETE: Borrar un post por ID
app.delete('/api/posts/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = posts.findIndex(p => p.id === id); // Buscamos en qué posición está

  if (index === -1) {
    return res.status(404).json({ error: "Post no encontrado" });
  }

  posts.splice(index, 1); // Lo borramos del array (quita 1 elemento en esa posición)
  res.json({ mensaje: "Post eliminado correctamente" });
});

// ----------------

// Iniciar servidor
const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});