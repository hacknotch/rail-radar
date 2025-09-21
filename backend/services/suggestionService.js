const { getSuggestions, updateSuggestions, getConflicts } = require('./dataService');

const getSuggestions = () => {
  return getSuggestions();
};

const getSuggestionById = (id) => {
  const suggestions = getSuggestions();
  return suggestions.find(suggestion => suggestion.id === id);
};

const generateSuggestions = (conflicts, trains) => {
  const suggestions = [];
  
  conflicts.forEach(conflict => {
    const train1 = trains.find(t => t.id === conflict.train1Id);
    const train2 = trains.find(t => t.id === conflict.train2Id);
    
    if (!train1 || !train2) return;
    
    // Simple priority-based suggestion
    const priority = getTrainPriority(train1, train2);
    const suggestedAction = priority === train1.id ? 
      `Hold ${train2.name} at next station` : 
      `Hold ${train1.name} at next station`;
    
    suggestions.push({
      id: `suggestion-${conflict.id}`,
      conflictId: conflict.id,
      type: 'Priority Resolution',
      description: suggestedAction,
      trainId: priority === train1.id ? train2.id : train1.id,
      delay: calculateDelay(priority === train1.id ? train2 : train1),
      location: conflict.blockId,
      priority: 'high',
      status: 'pending',
      createdAt: new Date().toISOString()
    });
  });
  
  updateSuggestions(suggestions);
  return suggestions;
};

const getTrainPriority = (train1, train2) => {
  // Express trains have higher priority
  if (train1.type === 'express' && train2.type !== 'express') {
    return train1.id;
  }
  if (train2.type === 'express' && train1.type !== 'express') {
    return train2.id;
  }
  
  // If both same type, prioritize the one with less delay
  return train1.delay <= train2.delay ? train1.id : train2.id;
};

const calculateDelay = (train) => {
  // Simple delay calculation based on train type
  return train.type === 'express' ? 2 : 5;
};

const acceptSuggestion = (id) => {
  const suggestions = getSuggestions();
  const suggestion = suggestions.find(s => s.id === id);
  
  if (!suggestion) {
    throw new Error('Suggestion not found');
  }
  
  suggestion.status = 'accepted';
  suggestion.acceptedAt = new Date().toISOString();
  
  updateSuggestions(suggestions);
  return suggestion;
};

const overrideSuggestion = (id) => {
  const suggestions = getSuggestions();
  const suggestion = suggestions.find(s => s.id === id);
  
  if (!suggestion) {
    throw new Error('Suggestion not found');
  }
  
  suggestion.status = 'overridden';
  suggestion.overriddenAt = new Date().toISOString();
  
  updateSuggestions(suggestions);
  return suggestion;
};

module.exports = {
  getSuggestions,
  getSuggestionById,
  generateSuggestions,
  acceptSuggestion,
  overrideSuggestion
};

