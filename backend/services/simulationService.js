const { getTrains, updateTrains } = require('./dataService');

const activeDelays = new Map();

const triggerDelay = (delayType, trainId, duration = 5) => {
  const trains = getTrains();
  const train = trains.find(t => t.id === trainId);
  
  if (!train) {
    throw new Error('Train not found');
  }
  
  const delayId = `delay-${Date.now()}`;
  const delay = {
    id: delayId,
    trainId,
    type: delayType,
    duration: duration * 60 * 1000, // Convert to milliseconds
    startTime: Date.now(),
    originalDelay: train.delay
  };
  
  activeDelays.set(delayId, delay);
  
  // Apply delay to train
  train.delay += duration;
  train.status = 'delayed';
  train.lastUpdated = new Date().toISOString();
  
  updateTrains(trains);
  
  return {
    success: true,
    delayId,
    message: `Applied ${duration} minute ${delayType} delay to ${train.name}`
  };
};

const resetSimulation = () => {
  const trains = getTrains();
  
  // Reset all trains to original state
  trains.forEach(train => {
    train.delay = 0;
    train.status = 'on-time';
    train.currentStationIndex = 0;
    train.latitude = train.stations[0].coords[0];
    train.longitude = train.stations[0].coords[1];
    train.speed = 0;
    train.lastUpdated = new Date().toISOString();
  });
  
  updateTrains(trains);
  activeDelays.clear();
  
  return {
    success: true,
    message: 'Simulation reset to initial state'
  };
};

const processActiveDelays = () => {
  const now = Date.now();
  const trains = getTrains();
  
  for (const [delayId, delay] of activeDelays) {
    if (now - delay.startTime >= delay.duration) {
      // Delay period completed
      const train = trains.find(t => t.id === delay.trainId);
      if (train) {
        train.delay = Math.max(0, train.delay - (delay.duration / 60000));
        if (train.delay === 0) {
          train.status = 'on-time';
        }
        train.lastUpdated = new Date().toISOString();
      }
      activeDelays.delete(delayId);
    }
  }
  
  updateTrains(trains);
};

module.exports = {
  triggerDelay,
  resetSimulation,
  processActiveDelays
};

