require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

// 🔧 Middlewares globales
app.use(cors());
app.use(express.json());

// 📦 Rutas
const guitarRoutes = require('./routes/guitars');
const authRoutes = require('./routes/auth');

// 🚏 Endpoints
app.use('/api/guitars', guitarRoutes);
app.use('/api/auth', authRoutes);

// 🏠 Ruta de prueba
app.get('/', (req, res) => {
  res.send('API GuitarShop funcionando 🎸');
});

// 🗄️ Conexión a MongoDB
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB conectado correctamente'))
  .catch(err => console.error('Error al conectar MongoDB:', err));

// 🚀 Levantar servidor
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
