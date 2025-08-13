-- Crear la base de datos si no existe
CREATE DATABASE IF NOT EXISTS rebook;
USE rebook;

-- Tabla de zapatos
CREATE TABLE IF NOT EXISTS zapatos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(255) NOT NULL,
    tipo VARCHAR(100) NOT NULL,
    precio DECIMAL(10,2) NOT NULL,
    color VARCHAR(50) NOT NULL,
    tamaño VARCHAR(20) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Tabla de materiales
CREATE TABLE IF NOT EXISTS materiales (
    id INT AUTO_INCREMENT PRIMARY KEY,
    material VARCHAR(255) NOT NULL,
    zapato_id INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (zapato_id) REFERENCES zapatos(id) ON DELETE CASCADE
);

-- Insertar algunos datos de ejemplo
INSERT INTO zapatos (nombre, tipo, precio, color, tamaño) VALUES
('Reebok Classic', 'Casual', 89.99, 'Blanco', '42'),
('Reebok Running', 'Deportivo', 129.99, 'Negro', '41'),
('Reebok Training', 'Entrenamiento', 149.99, 'Azul', '43'),
('Reebok Women', 'Mujer', 99.99, 'Rosa', '38');

INSERT INTO materiales (material, zapato_id) VALUES
('Cuero', 1),
('Goma', 1),
('Tela', 2),
('Sintético', 3),
('Mesh', 4);

-- Mostrar las tablas creadas
SHOW TABLES;
DESCRIBE zapatos;
DESCRIBE materiales;
