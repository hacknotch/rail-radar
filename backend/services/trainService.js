const { getTrains, updateTrains } = require('./dataService');

const getTrains = () => {
  return getTrains();
};

const getTrainById = (id) => {
  const trains = getTrains();
  return trains.find(train => train.id === id);
};

const updateTrainPosition = (id, positionData) => {
  const trains = getTrains();
  const trainIndex = trains.findIndex(train => train.id === id);
  
  if (trainIndex === -1) {
    throw new Error('Train not found');
  }

  trains[trainIndex] = {
    ...trains[trainIndex],
    ...positionData,
    lastUpdated: new Date().toISOString()
  };

  updateTrains(trains);
  return trains[trainIndex];
};

module.exports = {
  getTrains,
  getTrainById,
  updateTrainPosition
};

