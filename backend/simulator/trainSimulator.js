const { getTrains, updateTrains } = require('../services/dataService');
const { detectConflicts } = require('../services/conflictService');
const { generateSuggestions } = require('../services/suggestionService');
const { processActiveDelays } = require('../services/simulationService');

class TrainSimulator {
  constructor() {
    this.isRunning = false;
    this.intervalId = null;
    this.speedMultiplier = 1; // Speed up simulation
  }

  start() {
    if (this.isRunning) {
      console.log('Simulator already running');
      return;
    }

    this.isRunning = true;
    console.log('🚂 Starting train simulator...');
    
    // Update every 2 seconds
    this.intervalId = setInterval(() => {
      this.updateTrains();
      this.detectAndProcessConflicts();
      processActiveDelays();
    }, 2000);
  }

  stop() {
    if (!this.isRunning) {
      console.log('Simulator not running');
      return;
    }

    this.isRunning = false;
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
    console.log('🛑 Train simulator stopped');
  }

  updateTrains() {
    const trains = getTrains();
    const updatedTrains = trains.map(train => this.updateTrainPosition(train));
    updateTrains(updatedTrains);
  }

  updateTrainPosition(train) {
    const { stations, currentStationIndex } = train;
    
    if (currentStationIndex >= stations.length - 1) {
      // Train has reached destination
      return {
        ...train,
        speed: 0,
        status: 'arrived',
        lastUpdated: new Date().toISOString()
      };
    }

    const currentStation = stations[currentStationIndex];
    const nextStation = stations[currentStationIndex + 1];
    
    // Calculate movement towards next station
    const progress = this.calculateProgress(train);
    
    if (progress >= 1.0) {
      // Reached next station
      return {
        ...train,
        currentStationIndex: currentStationIndex + 1,
        latitude: nextStation.coords[0],
        longitude: nextStation.coords[1],
        speed: 0,
        status: 'stationary',
        nextStation: stations[currentStationIndex + 2]?.name || 'Terminal',
        lastUpdated: new Date().toISOString()
      };
    } else {
      // Moving between stations
      const newLat = currentStation.coords[0] + 
        (nextStation.coords[0] - currentStation.coords[0]) * progress;
      const newLon = currentStation.coords[1] + 
        (nextStation.coords[1] - currentStation.coords[1]) * progress;
      
      return {
        ...train,
        latitude: newLat,
        longitude: newLon,
        speed: this.getTrainSpeed(train),
        status: 'moving',
        lastUpdated: new Date().toISOString()
      };
    }
  }

  calculateProgress(train) {
    const now = new Date();
    const stationTime = new Date();
    const [hours, minutes] = train.stations[train.currentStationIndex].time.split(':');
    stationTime.setHours(parseInt(hours), parseInt(minutes), 0, 0);
    
    // Add delay to station time
    stationTime.setMinutes(stationTime.getMinutes() + train.delay);
    
    const nextStationTime = new Date();
    const [nextHours, nextMinutes] = train.stations[train.currentStationIndex + 1].time.split(':');
    nextStationTime.setHours(parseInt(nextHours), parseInt(nextMinutes), 0, 0);
    
    const totalTime = nextStationTime - stationTime;
    const elapsedTime = now - stationTime;
    
    return Math.min(Math.max(elapsedTime / totalTime, 0), 1);
  }

  getTrainSpeed(train) {
    // Different speeds for different train types
    const baseSpeed = train.type === 'express' ? 80 : 60;
    return Math.max(0, baseSpeed - (train.delay * 2)); // Reduce speed based on delay
  }

  detectAndProcessConflicts() {
    const trains = getTrains();
    const conflicts = detectConflicts(trains);
    const suggestions = generateSuggestions(conflicts, trains);
    
    if (conflicts.length > 0) {
      console.log(`⚠️  Detected ${conflicts.length} conflicts`);
    }
    
    if (suggestions.length > 0) {
      console.log(`💡 Generated ${suggestions.length} suggestions`);
    }
  }

  setSpeedMultiplier(multiplier) {
    this.speedMultiplier = multiplier;
    console.log(`Speed multiplier set to ${multiplier}x`);
  }
}

// Create singleton instance
const simulator = new TrainSimulator();

// Start simulator if run directly
if (require.main === module) {
  simulator.start();
  
  // Graceful shutdown
  process.on('SIGINT', () => {
    console.log('\n🛑 Shutting down simulator...');
    simulator.stop();
    process.exit(0);
  });
}

module.exports = simulator;

