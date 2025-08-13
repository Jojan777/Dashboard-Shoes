const mysql = require('mysql');

// Configuración de la conexión (sin especificar base de datos)
const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: ''
});

// Scripts SQL para crear las tablas
const createTables = [
  `CREATE TABLE IF NOT EXISTS zapatos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(255) NOT NULL,
    tipo VARCHAR(100) NOT NULL,
    precio DECIMAL(10,2) NOT NULL,
    color VARCHAR(50) NOT NULL,
    tamaño VARCHAR(20) NOT NULL,
    imagen VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
  )`,
  
  `CREATE TABLE IF NOT EXISTS materiales (
    id INT AUTO_INCREMENT PRIMARY KEY,
    material VARCHAR(255) NOT NULL,
    zapato_id INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (zapato_id) REFERENCES zapatos(id) ON DELETE CASCADE
  )`
];

// Datos de ejemplo
const sampleData = [
  `INSERT INTO zapatos (nombre, tipo, precio, color, tamaño, imagen) VALUES
   ('Reebok Classic', 'Casual', 89.99, 'Blanco', '42', 'zapatocasual.jpg'),
   ('Reebok Running', 'Deportivo', 129.99, 'Negro', '41', 'zapatodeportivo.jpg'),
   ('Reebok Training', 'Entrenamiento', 149.99, 'Azul', '43', 'zapatoentrenamiento.jpg'),
   ('Reebok Women', 'Mujer', 99.99, 'Rosa', '38', 'zapatomujer.jpg')`,
  
  `INSERT INTO materiales (material, zapato_id) VALUES
   ('Cuero', 1),
   ('Goma', 1),
   ('Tela', 2),
   ('Sintético', 3),
   ('Mesh', 4)`
];

// Función para ejecutar las consultas
async function createDatabase() {
  try {
    // Conectar a MySQL
    connection.connect((err) => {
      if (err) {
        console.error('Error al conectar a MySQL:', err);
        return;
      }
      console.log('Conectado a MySQL');
      
      // Crear base de datos si no existe
      connection.query('CREATE DATABASE IF NOT EXISTS rebook', (err) => {
        if (err) {
          console.error('Error al crear la base de datos:', err);
          return;
        }
        console.log('Base de datos "rebook" creada o ya existe');
        
        // Usar la base de datos
        connection.query('USE rebook', (err) => {
          if (err) {
            console.error('Error al usar la base de datos:', err);
            return;
          }
          console.log('Usando base de datos "rebook"');
          
          // Crear tablas
          createTables.forEach((query, index) => {
            connection.query(query, (err) => {
              if (err) {
                console.error(`Error al crear tabla ${index + 1}:`, err);
              } else {
                console.log(`Tabla ${index + 1} creada exitosamente`);
              }
            });
          });
          
          // Insertar datos de ejemplo después de un pequeño delay
          setTimeout(() => {
            sampleData.forEach((query, index) => {
              connection.query(query, (err) => {
                if (err) {
                  console.error(`Error al insertar datos ${index + 1}:`, err);
                } else {
                  console.log(`Datos de ejemplo ${index + 1} insertados`);
                }
              });
            });
            
            // Cerrar conexión después de insertar datos
            setTimeout(() => {
              connection.end();
              console.log('Proceso completado. Conexión cerrada.');
            }, 1000);
          }, 2000);
        });
      });
    });
  } catch (error) {
    console.error('Error general:', error);
    connection.end();
  }
}

// Ejecutar el script
createDatabase();
