const express = require('express');
const router = express.Router();
const { triggerDelay, resetSimulation } = require('../services/simulationService');

// Trigger artificial delay
router.post('/trigger', async (req, res) => {
  try {
    const { delayType, trainId, duration } = req.body;
    const result = await triggerDelay(delayType, trainId, duration);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Reset simulation
router.post('/reset', async (req, res) => {
  try {
    const result = await resetSimulation();
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

