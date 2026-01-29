const express = require('express');
const router = express.Router();
const Guitar = require('../models/Guitar');
const auth = require('../middleware/auth');


// CREATE - agregar guitarra
router.post('/', async (req, res) => {
  try {
    const guitar = new Guitar(req.body);
    await guitar.save();
    res.status(201).json(guitar);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// READ - obtener todas las guitarras
router.get('/', async (req, res) => {
  try {
    const guitars = await Guitar.find();
    res.json(guitars);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// READ - obtener una guitarra por ID
router.get('/:id', async (req, res) => {
  try {
    const guitar = await Guitar.findById(req.params.id);
    if (!guitar) {
      return res.status(404).json({ message: 'Guitarra no encontrada' });
    }
    res.json(guitar);
  } catch (error) {
    res.status(400).json({ message: 'ID inválido' });
  }
});

// UPDATE - actualizar guitarra
router.put('/:id', async (req, res) => {
  try {
    const guitar = await Guitar.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(guitar);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// DELETE - eliminar guitarra
router.delete('/:id', async (req, res) => {
  try {
    await Guitar.findByIdAndDelete(req.params.id);
    res.json({ message: 'Guitarra eliminada' });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;
