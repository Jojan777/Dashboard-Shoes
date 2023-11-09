const express = require('express');
const router = express.Router();
const connection = require('../database/connection');


router.get('/zapatos', (req, res) => {
    const sql = `SELECT * FROM zapatos`;
    connection.query(sql, (err, results) => {
      if (err) {
        console.log('Error al obtener zapatos:', err);
        res.status(500).send('Error al obtener zapatos');
      } else {
        res.json(results);
      }
    });
  });

router.get('/zapatos/:id', (req, res) => {
    const id = req.params.id;
    const sql = `SELECT * FROM zapatos WHERE id = ?`;
    connection.query(sql, [id], (err, results) => {
      if (err) {
        console.log('Error al obtener zapato:', err);
        res.status(500).send('Error al obtener zapato');
      } else {
        if (results.length > 0) {
          res.json(results[0]);
        } else {
          res.status(404).send('Zapato no encontrado');
        }
      }
    });
  });
  

router.post('/zapatos', (req, res) => {
    const { nombre, tipo, precio, color, tamaño } = req.body;
  
    const sql = `INSERT INTO zapatos (nombre, tipo, precio, color, tamaño) VALUES (?, ?, ?, ?, ?)`;
    connection.query(sql, [nombre, tipo, precio, color, tamaño], (err, results) => {
      if (err) {
        console.log('Error al crear zapato:', err);
        res.status(500).send('Error al crear zapato');
      } else {
        res.json({ message: 'Zapato creado exitosamente' });
      }
    });
  });
  

router.put('/zapatos/:id', (req, res) => {
    const id = req.params.id;
    const { nombre, tipo, precio, color, tamaño } = req.body;
  
    const sql = `UPDATE zapatos SET nombre = ?, tipo = ?, precio = ?, color = ?, tamaño = ? WHERE id = ?`;
    connection.query(sql, [nombre, tipo, precio, color, tamaño, id], (err, results) => {
      if (err) {
        console.log('Error al actualizar zapato:', err);
        res.status(500).send('Error al actualizar zapato');
      } else {
        res.json({ message: 'Zapato actualizado exitosamente' });
      }
    });
  });

  
router.delete('/zapatos/:id', (req, res) => {
    const id = req.params.id;
  
    const sql = `DELETE FROM zapatos WHERE id = ?`;
    connection.query(sql, [id], (err, results) => {
      if (err) {
        console.log('Error al eliminar zapato:', err);
        res.status(500).send('Error al eliminar zapato');
      } else {
        res.json({ message: 'Zapato eliminado exitosamente' });
      }
    });
  });
  

router.get('/materiales', (req, res) => {
    const sql = `SELECT * FROM materiales`;
    connection.query(sql, (err, results) => {
      if (err) {
        console.log('Error al obtener materiales:', err);
        res.status(500).send('Error al obtener materiales');
      } else {
        res.json(results);
      }
    });
  });
  

  router.get('/materiales/:id', (req, res) => {
    const id = req.params.id;
    const sql = `SELECT * FROM materiales WHERE id = ?`;
    connection.query(sql, [id], (err, results) => {
      if (err) {
        console.log('Error al obtener material:', err);
        res.status(500).send('Error al obtener material');
      } else {
        if (results.length > 0) {
          res.json(results[0]);
        } else {
          res.status(404).send('Material no encontrado');
        }
      }
    });
  });

 
  router.post('/materiales', (req, res) => {
    const { material, zapato_id } = req.body;
  
    const sql = `INSERT INTO materiales (material, zapato_id) VALUES (?, ?)`;
    connection.query(sql, [material, zapato_id], (err, results) => {
      if (err) {
        console.log('Error al crear material:', err);
        res.status(500).send('Error al crear material');
      } else {
        res.json({ message: 'Material creado exitosamente' });
      }
    });
  });

  
  router.delete('/materiales/:id', (req, res) => {
    const id = req.params.id;
  
    const sql = `DELETE FROM materiales WHERE id = ?`;
    connection.query(sql, [id], (err, results) => {
      if (err) {
        console.log('Error al eliminar material:', err);
        res.status(500).send('Error al eliminar material');
      } else {
        res.json({ message: 'Material eliminado exitosamente' });
      }
    });
  });
  

  
module.exports = router;