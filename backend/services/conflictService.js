const { getConflicts, updateConflicts } = require('./dataService');

const getConflicts = () => {
  return getConflicts();
};

const getConflictById = (id) => {
  const conflicts = getConflicts();
  return conflicts.find(conflict => conflict.id === id);
};

const detectConflicts = (trains) => {
  const conflicts = [];
  
  // Simple conflict detection based on proximity
  for (let i = 0; i < trains.length; i++) {
    for (let j = i + 1; j < trains.length; j++) {
      const train1 = trains[i];
      const train2 = trains[j];
      
      // Calculate distance between trains
      const distance = calculateDistance(
        train1.latitude, train1.longitude,
        train2.latitude, train2.longitude
      );
      
      // If trains are within 1km of each other, consider it a conflict
      if (distance < 1.0) {
        conflicts.push({
          id: `conflict-${train1.id}-${train2.id}`,
          train1: train1.name,
          train2: train2.name,
          train1Id: train1.id,
          train2Id: train2.id,
          latitude: (train1.latitude + train2.latitude) / 2,
          longitude: (train1.longitude + train2.longitude) / 2,
          blockId: `BLK-${Math.floor(Math.random() * 1000)}`,
          position: `${Math.floor(distance * 1000)}m apart`,
          eta: 'Immediate',
          severity: distance < 0.5 ? 'high' : 'medium',
          detectedAt: new Date().toISOString()
        });
      }
    }
  }
  
  updateConflicts(conflicts);
  return conflicts;
};

const calculateDistance = (lat1, lon1, lat2, lon2) => {
  const R = 6371; // Earth's radius in kilometers
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon/2) * Math.sin(dLon/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return R * c;
};

module.exports = {
  getConflicts,
  getConflictById,
  detectConflicts
};

