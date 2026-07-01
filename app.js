// Importar dependencias principales
const express = require('express');
const bodyParser = require('body-parser');

// Crear aplicación Express
const app = express();

// Middleware para interpretar JSON en las peticiones
app.use(bodyParser.json());

// Importar rutas de autenticación
const authRouter = require('./routes/auth');

// Usar las rutas bajo el prefijo /auth
app.use('/auth', authRouter);

// Ruta de prueba inicial
app.get('/', (req, res) => {
    res.send('Servidor funcionando correctamente');
});

// Definir puerto
const PORT = 3000;

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`Servidor iniciado en http://localhost:${PORT}`);
});
