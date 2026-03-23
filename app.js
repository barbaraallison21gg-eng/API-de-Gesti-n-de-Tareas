const express = require('express');
const app = express();
// IMPORTANTE: Aquí pedimos AMBAS cosas a la carpeta models
const { Tarea, sequelize } = require('./models'); 

// 1. CONFIGURACIÓN: Para que el servidor entienda JSON
app.use(express.json());

// 2. RUTA: Obtener todas las tareas (GET)
app.get('/tareas', async (req, res) => {
  try {
    const tareas = await Tarea.findAll();
    res.json(tareas);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener tareas' });
  }
});

// 3. RUTA: Crear una tarea (POST)
app.post('/tareas', async (req, res) => {
  try {
    const nuevaTarea = await Tarea.create(req.body);
    res.status(201).json(nuevaTarea);
  } catch (error) {
    res.status(400).json({ error: 'Error al crear la tarea' });
  }
});

// 4. RUTA: Obtener una sola tarea por su ID (GET)
app.get('/tareas/:id', async (req, res) => {
  try {
    const tarea = await Tarea.findByPk(req.params.id);
    if (!tarea) return res.status(404).json({ error: 'No existe la tarea' });
    res.json(tarea);
  } catch (error) {
    res.status(500).json({ error: 'Error en el servidor' });
  }
});

// 5. RUTA: Actualizar una tarea (PUT)
app.put('/tareas/:id', async (req, res) => {
  try {
    const [actualizado] = await Tarea.update(req.body, { 
      where: { id: req.params.id } 
    });
    if (actualizado === 0) return res.status(404).json({ error: 'No existe para actualizar' });
    res.json({ mensaje: 'Actualizado correctamente' });
  } catch (error) {
    res.status(400).json({ error: 'Error al actualizar' });
  }
});

// 6. RUTA: Eliminar una tarea (DELETE)
app.delete('/tareas/:id', async (req, res) => {
  try {
    const borrado = await Tarea.destroy({ 
      where: { id: req.params.id } 
    });
    if (borrado === 0) return res.status(404).json({ error: 'No existe para borrar' });
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: 'Error al borrar' });
  }
});

// 7. SINCRONIZAR Y ARRANCAR
// Esto asegura que la base de datos esté lista antes de abrir el puerto 3000
sequelize.sync().then(() => {
  app.listen(3000, () => {
    console.log('🚀 Servidor listo en http://localhost:3000');
  });
}).catch(err => {
  console.error('❌ Error al conectar la base de datos:', err);
});