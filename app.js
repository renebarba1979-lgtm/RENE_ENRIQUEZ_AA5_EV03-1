// Importar dependencias principales
const express = require('express');
const bodyParser = require('body-parser');
const mysql = require('mysql2');

// Crear aplicación Express
const app = express();

// Middleware para interpretar JSON en las peticiones
app.use(bodyParser.json());

// Conexión a MySQL
const connection = mysql.createConnection({
  host: 'localhost',
  user: 'app_user',
  password: 'Star26comina5=',
  database: 'MySQL97'
});

// Importar rutas de autenticación
const authRouter = require('./routes/auth');

// Usar las rutas bajo el prefijo /auth
app.use('/auth', authRouter);

// Ruta de prueba inicial
app.get('/', (req, res) => {
  res.send('Servidor funcionando correctamente');
});

// ----------------------
// CRUD de productos
// ----------------------

// GET productos
app.get('/productos', (req, res) => {
  connection.query('SELECT * FROM productos', (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: 'Error al obtener productos' });
    }
    res.json(results);
  });
});

// POST productos
app.post('/productos', (req, res) => {
  const { nombre, precio, stock } = req.body;
  const sql = 'INSERT INTO productos (nombre, precio, stock) VALUES (?, ?, ?)';
  connection.query(sql, [nombre, precio, stock], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: 'Error al crear producto' });
    }
    res.json({ message: 'Producto creado correctamente', id: result.insertId });
  });
});

// PUT productos
app.put('/productos/:id', (req, res) => {
  const { id } = req.params;
  const { nombre, precio, stock } = req.body;
  const sql = 'UPDATE productos SET nombre=?, precio=?, stock=? WHERE id=?';
  connection.query(sql, [nombre, precio, stock, id], (err) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: 'Error al actualizar producto' });
    }
    res.json({ message: 'Producto actualizado correctamente' });
  });
});

// DELETE productos
app.delete('/productos/:id', (req, res) => {
  const { id } = req.params;
  const sql = 'DELETE FROM productos WHERE id=?';
  connection.query(sql, [id], (err) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: 'Error al eliminar producto' });
    }
    res.json({ message: 'Producto eliminado correctamente' });
  });
});

// ----------------------

// Definir puerto
const PORT = 3000;

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor iniciado en http://localhost:${PORT}`);
});
