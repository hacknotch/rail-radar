const express = require('express');
const router = express.Router();
const { getConflicts, getConflictById } = require('../services/conflictService');

// Get all conflicts
router.get('/', async (req, res) => {
  try {
    const conflicts = await getConflicts();
    res.json(conflicts);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get specific conflict
router.get('/:id', async (req, res) => {
  try {
    const conflict = await getConflictById(req.params.id);
    if (!conflict) {
      return res.status(404).json({ error: 'Conflict not found' });
    }
    res.json(conflict);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

