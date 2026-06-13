const express = require('express');
const router = express.Router();

let habitaciones = [];

// Listar habitaciones
router.get('/', (req, res) => {
    res.json(habitaciones);
});

// Registrar habitación
router.post('/', (req, res) => {

    const { numero, tipo, estado } = req.body;

    if (!numero || !tipo || !estado) {
        return res.status(400).json({
            mensaje: 'Todos los campos son obligatorios'
        });
    }

    const estadosValidos = ['Disponible', 'Ocupada', 'Mantenimiento'];

    if (!estadosValidos.includes(estado)) {
        return res.status(400).json({
            mensaje: 'Estado inválido'
        });
    }

    const nuevaHabitacion = {
        id: habitaciones.length + 1,
        numero,
        tipo,
        estado
    };

    habitaciones.push(nuevaHabitacion);

    res.status(201).json({
        mensaje: 'Habitación registrada correctamente',
        habitacion: nuevaHabitacion
    });
});

// Consultar habitación por ID
router.get('/:id', (req, res) => {

    const id = parseInt(req.params.id);

    const habitacion = habitaciones.find(h => h.id === id);

    if (!habitacion) {
        return res.status(404).json({
            mensaje: 'Habitación no encontrada'
        });
    }

    res.json(habitacion);
});

// Actualizar habitación
router.put('/:id', (req, res) => {

    const id = parseInt(req.params.id);

    const habitacion = habitaciones.find(h => h.id === id);

    if (!habitacion) {
        return res.status(404).json({
            mensaje: 'Habitación no encontrada'
        });
    }

    const { numero, tipo, estado } = req.body;

    if (!numero || !tipo || !estado) {
        return res.status(400).json({
            mensaje: 'Todos los campos son obligatorios'
        });
    }

    habitacion.numero = numero;
    habitacion.tipo = tipo;
    habitacion.estado = estado;

    res.json({
        mensaje: 'Habitación actualizada correctamente',
        habitacion
    });
});

// Eliminar habitación
router.delete('/:id', (req, res) => {

    const id = parseInt(req.params.id);

    const indice = habitaciones.findIndex(h => h.id === id);

    if (indice === -1) {
        return res.status(404).json({
            mensaje: 'Habitación no encontrada'
        });
    }

    habitaciones.splice(indice, 1);

    res.json({
        mensaje: 'Habitación eliminada correctamente'
    });
});

module.exports = router;