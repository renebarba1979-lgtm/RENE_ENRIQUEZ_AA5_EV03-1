// =======================================
// Importar librería mysql2
// =======================================
// Usamos 'mysql2' en lugar de 'mysql' porque soporta el plugin moderno
// 'caching_sha2_password' que viene por defecto en MySQL 8+.
// Esto evita el error de autenticación que viste antes.
const mysql = require('mysql2');

// =======================================
// Crear conexión a la base de datos
// =======================================
// Aquí definimos los parámetros de conexión:
// - host: servidor donde corre MySQL (localhost si es tu PC)
// - user: el usuario de MySQL que creaste para tu aplicación
// - password: la contraseña de ese usuario
// - database: el nombre de la base de datos que usarás
const db = mysql.createConnection({
    host: 'localhost',
    user: 'app_user',             // Usuario de MySQL (ajusta si usas otro)
    password: 'Star26comina5=',   // Contraseña de MySQL (ajusta si cambias)
    database: 'login_db'          // Base de datos donde están tus tablas
});

// =======================================
// Conectar y verificar
// =======================================
// Intentamos establecer la conexión. Si hay error, lo mostramos en consola.
// Si la conexión es exitosa, mostramos un mensaje confirmando.
db.connect((err) => {
    if (err) {
        console.error('Error al conectar a MySQL:', err);
        return;
    }
    console.log('Conexión a MySQL establecida correctamente');
});

// =======================================
// Exportar conexión
// =======================================
// Exportamos la conexión para poder usarla en otros archivos,
// como en 'auth.js' para ejecutar consultas SQL.
module.exports = db;
