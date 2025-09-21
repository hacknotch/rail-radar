/**
 * Demo script to showcase precise track following
 * Shows how trains move smoothly along the railway track curves
 */

const TrackFollowingSystem = require('./track-following-system');

console.log('🚂 Smart Railway Track Following Demo');
console.log('=====================================\n');

// Initialize track system
const trackSystem = new TrackFollowingSystem();

// Demo 1: Show track information
console.log('📏 Track Information:');
console.log(`Total Length: ${trackSystem.totalTrackLength.toFixed(2)} km`);
console.log(`Stations: ${Object.keys(trackSystem.stationPositions).length}`);
console.log(`Track Points: ${trackSystem.trackCoordinates.length}\n`);

// Demo 2: Show station positions
console.log('🚉 Station Positions:');
Object.entries(trackSystem.stationPositions).forEach(([code, distance]) => {
    const name = trackSystem.getStationName(code);
    console.log(`${code.padEnd(6)} - ${name.padEnd(20)} - ${distance.toFixed(1)} km`);
});
console.log('');

// Demo 3: Simulate train movement along track
console.log('🚂 Simulating Train Movement:');
console.log('=============================');

const demoTrains = [
    { id: 'T001', name: 'Shatabdi Express', currentStation: 'SBC', nextStation: 'KGI', progress: 0.0 },
    { id: 'T002', name: 'Chamundi Express', currentStation: 'KGI', nextStation: 'NYH', progress: 0.3 },
    { id: 'T003', name: 'Mysore Express', currentStation: 'RMGM', nextStation: 'CPT', progress: 0.7 },
    { id: 'T004', name: 'Mysore Passenger', currentStation: 'MAD', nextStation: 'MYA', progress: 0.5 },
    { id: 'T005', name: 'Gol Gumbaz Express', currentStation: 'S', nextStation: 'NHY', progress: 0.8 }
];

demoTrains.forEach((train, index) => {
    console.log(`\n${index + 1}. ${train.name} (${train.id})`);
    console.log(`   Route: ${train.currentStation} → ${train.nextStation}`);
    console.log(`   Progress: ${(train.progress * 100).toFixed(1)}%`);
    
    const position = trackSystem.getTrainPosition(
        train.id, 
        train.currentStation, 
        train.nextStation, 
        train.progress
    );
    
    console.log(`   Position: ${position.latitude.toFixed(6)}, ${position.longitude.toFixed(6)}`);
    console.log(`   Distance from start: ${position.distanceFromStart.toFixed(2)} km`);
});

// Demo 4: Show track polyline data
console.log('\n🗺️ Track Polyline Data:');
console.log('========================');
const polyline = trackSystem.getTrackPolyline();
console.log(`Total coordinates: ${polyline.length}`);
console.log('First 5 points:');
polyline.slice(0, 5).forEach((point, index) => {
    console.log(`  ${index + 1}. [${point[0].toFixed(6)}, ${point[1].toFixed(6)}]`);
});
console.log('...');
console.log('Last 5 points:');
polyline.slice(-5).forEach((point, index) => {
    console.log(`  ${polyline.length - 4 + index}. [${point[0].toFixed(6)}, ${point[1].toFixed(6)}]`);
});

// Demo 5: Show station markers
console.log('\n🚉 Station Markers:');
console.log('===================');
const stations = trackSystem.getStationMarkers();
stations.forEach((station, index) => {
    console.log(`${index + 1}. ${station.code} - ${station.name}`);
    console.log(`   Position: [${station.lat.toFixed(6)}, ${station.lng.toFixed(6)}]`);
    console.log(`   Distance: ${station.distance.toFixed(2)} km`);
});

// Demo 6: Generate realistic train data
console.log('\n🚂 Generated Realistic Train Data:');
console.log('==================================');
const realisticTrains = trackSystem.generateRealisticTrainData();
console.log(`Generated ${realisticTrains.length} trains:`);

realisticTrains.slice(0, 3).forEach((train, index) => {
    console.log(`\n${index + 1}. ${train.name} (${train.train_no})`);
    console.log(`   Type: ${train.type}`);
    console.log(`   Position: [${train.latitude.toFixed(6)}, ${train.longitude.toFixed(6)}]`);
    console.log(`   Speed: ${train.speed} km/h`);
    console.log(`   Route: ${train.currentStation} → ${train.nextStation}`);
    console.log(`   Progress: ${(train.progress * 100).toFixed(1)}%`);
    console.log(`   Distance: ${train.distanceFromStart.toFixed(2)} km`);
});

console.log('\n✅ Demo completed successfully!');
console.log('\n🌐 Open http://localhost:3001 to see the live system');
console.log('📊 Backend API: http://localhost:5000/api/trains/precise');
console.log('🗺️ Track API: http://localhost:5000/api/track');

