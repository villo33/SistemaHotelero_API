const express = require('express');
const router = express.Router();

let reservas = [];

// Listar reservas
router.get('/', (req, res) => {
    res.json(reservas);
});

// Crear reserva
router.post('/', (req, res) => {

    const {
        huespedId,
        habitacionId,
        fechaEntrada,
        fechaSalida
    } = req.body;

    // Validaciones
    if (!huespedId || !habitacionId || !fechaEntrada || !fechaSalida) {
        return res.status(400).json({
            mensaje: 'Todos los campos son obligatorios'
        });
    }

    // Validar fechas
    if (new Date(fechaSalida) <= new Date(fechaEntrada)) {
        return res.status(400).json({
            mensaje: 'La fecha de salida debe ser posterior a la fecha de entrada'
        });
    }

    const nuevaReserva = {
        id: reservas.length + 1,
        huespedId,
        habitacionId,
        fechaEntrada,
        fechaSalida
    };

    reservas.push(nuevaReserva);

    res.status(201).json({
        mensaje: 'Reserva creada correctamente',
        reserva: nuevaReserva
    });
});

// Consultar reserva por ID
router.get('/:id', (req, res) => {

    const id = parseInt(req.params.id);

    const reserva = reservas.find(r => r.id === id);

    if (!reserva) {
        return res.status(404).json({
            mensaje: 'Reserva no encontrada'
        });
    }

    res.json(reserva);
});

// Actualizar reserva
router.put('/:id', (req, res) => {

    const id = parseInt(req.params.id);

    const reserva = reservas.find(r => r.id === id);

    if (!reserva) {
        return res.status(404).json({
            mensaje: 'Reserva no encontrada'
        });
    }

    const {
        huespedId,
        habitacionId,
        fechaEntrada,
        fechaSalida
    } = req.body;

    if (!huespedId || !habitacionId || !fechaEntrada || !fechaSalida) {
        return res.status(400).json({
            mensaje: 'Todos los campos son obligatorios'
        });
    }

    reserva.huespedId = huespedId;
    reserva.habitacionId = habitacionId;
    reserva.fechaEntrada = fechaEntrada;
    reserva.fechaSalida = fechaSalida;

    res.json({
        mensaje: 'Reserva actualizada correctamente',
        reserva
    });
});

// Eliminar reserva
router.delete('/:id', (req, res) => {

    const id = parseInt(req.params.id);

    const indice = reservas.findIndex(r => r.id === id);

    if (indice === -1) {
        return res.status(404).json({
            mensaje: 'Reserva no encontrada'
        });
    }

    reservas.splice(indice, 1);

    res.json({
        mensaje: 'Reserva eliminada correctamente'
    });
});

module.exports = router;