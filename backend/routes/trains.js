const express = require('express');
const router = express.Router();
const { getTrains, getTrainById, updateTrainPosition } = require('../services/trainService');

// Get all trains
router.get('/', async (req, res) => {
  try {
    const trains = await getTrains();
    res.json(trains);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get specific train
router.get('/:id', async (req, res) => {
  try {
    const train = await getTrainById(req.params.id);
    if (!train) {
      return res.status(404).json({ error: 'Train not found' });
    }
    res.json(train);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update train position
router.put('/:id/position', async (req, res) => {
  try {
    const { latitude, longitude, speed, status } = req.body;
    const updatedTrain = await updateTrainPosition(req.params.id, {
      latitude,
      longitude,
      speed,
      status
    });
    res.json(updatedTrain);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

