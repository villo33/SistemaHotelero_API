const express = require('express');

const app = express();

app.use(express.json());

// Importar rutas
const huespedesRoutes = require('./routes/huespedes');
const habitacionesRoutes = require('./routes/habitaciones');
const reservasRoutes = require('./routes/reservas');

// Ruta principal
app.get('/', (req, res) => {
    res.json({
        mensaje: 'API del Sistema Hotelero funcionando'
    });
});

// Usar rutas de huéspedes
app.use('/huespedes', huespedesRoutes);
app.use('/habitaciones', habitacionesRoutes);
app.use('/reservas', reservasRoutes);

const puerto = 3001;

app.listen(puerto, () => {
    console.log(`Servidor ejecutándose en http://localhost:${puerto}`);
});