const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// Crear conexión a SQLite
const dbPath = path.join(__dirname, 'database', 'rebook.db');
const connection = new sqlite3.Database(dbPath);

// Crear las tablas si no existen
const createTables = () => {
  const createZapatosTable = `
    CREATE TABLE IF NOT EXISTS zapatos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nombre TEXT NOT NULL,
      tipo TEXT NOT NULL,
      precio REAL NOT NULL,
      color TEXT NOT NULL,
      tamaño TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `;

  const createMaterialesTable = `
    CREATE TABLE IF NOT EXISTS materiales (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      material TEXT NOT NULL,
      zapato_id INTEGER,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (zapato_id) REFERENCES zapatos(id) ON DELETE CASCADE
    )
  `;

  connection.run(createZapatosTable, (err) => {
    if (err) {
      console.error('Error al crear tabla zapatos:', err);
    } else {
      console.log('Tabla zapatos creada exitosamente');
    }
  });

  connection.run(createMaterialesTable, (err) => {
    if (err) {
      console.error('Error al crear tabla materiales:', err);
    } else {
      console.log('Tabla materiales creada exitosamente');
    }
  });
};

// Inicializar la base de datos
createTables();

module.exports = connection;
