const express = require('express');
const router = express.Router();
const { 
  getSuggestions, 
  getSuggestionById, 
  acceptSuggestion, 
  overrideSuggestion 
} = require('../services/suggestionService');

// Get all suggestions
router.get('/', async (req, res) => {
  try {
    const suggestions = await getSuggestions();
    res.json(suggestions);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get specific suggestion
router.get('/:id', async (req, res) => {
  try {
    const suggestion = await getSuggestionById(req.params.id);
    if (!suggestion) {
      return res.status(404).json({ error: 'Suggestion not found' });
    }
    res.json(suggestion);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Accept suggestion
router.post('/:id/accept', async (req, res) => {
  try {
    const suggestion = await acceptSuggestion(req.params.id);
    res.json(suggestion);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Override suggestion
router.post('/:id/override', async (req, res) => {
  try {
    const suggestion = await overrideSuggestion(req.params.id);
    res.json(suggestion);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

