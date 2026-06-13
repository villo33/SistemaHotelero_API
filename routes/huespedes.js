const express = require('express');
const router = express.Router();

// Base de datos temporal
let huespedes = [];

// Obtener todos los huéspedes
router.get('/', (req, res) => {
    res.json(huespedes);
});

// Registrar huésped
router.post('/', (req, res) => {

    const { nombre, documento, correo, telefono } = req.body;

    // Validaciones
    if (!nombre || !documento || !correo || !telefono) {
        return res.status(400).json({
            mensaje: 'Todos los campos son obligatorios'
        });
    }

    const nuevoHuesped = {
        id: huespedes.length + 1,
        nombre,
        documento,
        correo,
        telefono
    };

    huespedes.push(nuevoHuesped);

    res.status(201).json({
        mensaje: 'Huésped registrado correctamente',
        huesped: nuevoHuesped
    });
});
// Obtener huésped por ID
router.get('/:id', (req, res) => {

    const id = parseInt(req.params.id);

    const huesped = huespedes.find(h => h.id === id);

    if (!huesped) {
        return res.status(404).json({
            mensaje: 'Huésped no encontrado'
        });
    }

    res.json(huesped);
});


// Actualizar huésped
router.put('/:id', (req, res) => {

    const id = parseInt(req.params.id);

    const huesped = huespedes.find(h => h.id === id);

    if (!huesped) {
        return res.status(404).json({
            mensaje: 'Huésped no encontrado'
        });
    }

    const { nombre, documento, correo, telefono } = req.body;

    if (!nombre || !documento || !correo || !telefono) {
        return res.status(400).json({
            mensaje: 'Todos los campos son obligatorios'
        });
    }

    huesped.nombre = nombre;
    huesped.documento = documento;
    huesped.correo = correo;
    huesped.telefono = telefono;

    res.json({
        mensaje: 'Huésped actualizado correctamente',
        huesped
    });
});


// Eliminar huésped
router.delete('/:id', (req, res) => {

    const id = parseInt(req.params.id);

    const indice = huespedes.findIndex(h => h.id === id);

    if (indice === -1) {
        return res.status(404).json({
            mensaje: 'Huésped no encontrado'
        });
    }

    huespedes.splice(indice, 1);

    res.json({
        mensaje: 'Huésped eliminado correctamente'
    });
});

module.exports = router;