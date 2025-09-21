const fs = require('fs').promises;
const path = require('path');

let trains = [];
let conflicts = [];
let suggestions = [];

// Sample timetable data
const timetable = [
  {
    id: 'T001',
    name: 'Shatabdi Express',
    type: 'express',
    route: 'Bengaluru-Mysuru',
    stations: [
      { name: 'Bengaluru Junction', coords: [12.9716, 77.5946], time: '06:00' },
      { name: 'Kengeri', coords: [12.9, 77.5], time: '06:15' },
      { name: 'Ramanagara', coords: [12.7, 77.2], time: '06:30' },
      { name: 'Channapatna', coords: [12.6, 77.0], time: '06:45' },
      { name: 'Maddur', coords: [12.5, 76.8], time: '07:00' },
      { name: 'Mysuru Junction', coords: [12.2958, 76.6394], time: '07:15' }
    ]
  },
  {
    id: 'T002',
    name: 'Chamundi Express',
    type: 'express',
    route: 'Mysuru-Bengaluru',
    stations: [
      { name: 'Mysuru Junction', coords: [12.2958, 76.6394], time: '08:00' },
      { name: 'Maddur', coords: [12.5, 76.8], time: '08:15' },
      { name: 'Channapatna', coords: [12.6, 77.0], time: '08:30' },
      { name: 'Ramanagara', coords: [12.7, 77.2], time: '08:45' },
      { name: 'Kengeri', coords: [12.9, 77.5], time: '09:00' },
      { name: 'Bengaluru Junction', coords: [12.9716, 77.5946], time: '09:15' }
    ]
  },
  {
    id: 'T003',
    name: 'Passenger Train',
    type: 'passenger',
    route: 'Bengaluru-Mysuru',
    stations: [
      { name: 'Bengaluru Junction', coords: [12.9716, 77.5946], time: '07:00' },
      { name: 'Kengeri', coords: [12.9, 77.5], time: '07:20' },
      { name: 'Ramanagara', coords: [12.7, 77.2], time: '07:40' },
      { name: 'Channapatna', coords: [12.6, 77.0], time: '08:00' },
      { name: 'Maddur', coords: [12.5, 76.8], time: '08:20' },
      { name: 'Mysuru Junction', coords: [12.2958, 76.6394], time: '08:40' }
    ]
  }
];

const initializeData = () => {
  // Initialize trains with current positions
  trains = timetable.map(train => ({
    ...train,
    currentStationIndex: 0,
    latitude: train.stations[0].coords[0],
    longitude: train.stations[0].coords[1],
    speed: 0,
    status: 'stationary',
    nextStation: train.stations[1]?.name || 'Terminal',
    delay: 0,
    lastUpdated: new Date().toISOString()
  }));

  // Initialize conflicts (empty initially)
  conflicts = [];

  // Initialize suggestions (empty initially)
  suggestions = [];

  console.log('📊 Data initialized with', trains.length, 'trains');
};

const getTrains = () => trains;
const getConflicts = () => conflicts;
const getSuggestions = () => suggestions;

const updateTrains = (newTrains) => {
  trains = newTrains;
};

const updateConflicts = (newConflicts) => {
  conflicts = newConflicts;
};

const updateSuggestions = (newSuggestions) => {
  suggestions = newSuggestions;
};

module.exports = {
  initializeData,
  getTrains,
  getConflicts,
  getSuggestions,
  updateTrains,
  updateConflicts,
  updateSuggestions,
  timetable
};

