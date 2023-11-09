const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const routes = require('./routes/all-routes.routes');

const app = express();

// Middleware para parsear el cuerpo de las solicitudes HTTP
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

// Middleware para permitir peticiones desde otros dominios (CORS)
app.use(cors());

// Usar el archivo de rutas como middleware
app.use('/', routes);

// Iniciar el servidor
app.listen(3002, () => {
  console.log('Servidor iniciado en el puerto 3002');
});