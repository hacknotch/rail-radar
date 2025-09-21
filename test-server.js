const http = require('http');
const RailAPIService = require('./rail-api-service');
const TrackFollowingSystem = require('./track-following-system');

// Initialize services
const railAPI = new RailAPIService();
const trackSystem = new TrackFollowingSystem();

const server = http.createServer(async (req, res) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
    
    res.writeHead(200, {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*'
    });
    
    if (req.url === '/api/health') {
        res.end(JSON.stringify({ 
            status: 'OK', 
            timestamp: new Date().toISOString(),
            message: 'Rail Radar Backend is running!'
        }));
        } else if (req.url === '/api/trains') {
            try {
                // Get live train data from Railway API
                console.log('Fetching live train data from Railway API...');
                const liveTrains = await railAPI.getAllLiveTrains();
                
                if (liveTrains && liveTrains.length > 0) {
                    console.log(`Successfully fetched ${liveTrains.length} live trains`);
                    res.end(JSON.stringify(liveTrains));
                } else {
                    // Fallback to simulated data if API fails
                    console.log('API failed, using fallback simulated data');
                    const fallbackTrains = getFallbackTrainData();
                    res.end(JSON.stringify(fallbackTrains));
                }
            } catch (error) {
                console.log('Error fetching live train data:', error.message);
                // Fallback to simulated data
                const fallbackTrains = getFallbackTrainData();
                res.end(JSON.stringify(fallbackTrains));
            }
        } else if (req.url === '/api/trains/simulated') {
            // Keep simulated data as backup endpoint
            const fallbackTrains = getFallbackTrainData();
            res.end(JSON.stringify(fallbackTrains));
        } else if (req.url === '/api/trains/precise') {
            // New endpoint for precise track-following trains
            const preciseTrains = trackSystem.generateRealisticTrainData();
            res.end(JSON.stringify(preciseTrains));
        } else if (req.url === '/api/track') {
            // Get track polyline data
            const trackData = {
                polyline: trackSystem.getTrackPolyline(),
                stations: trackSystem.getStationMarkers(),
                totalLength: trackSystem.totalTrackLength
            };
            res.end(JSON.stringify(trackData));
        } else if (req.url === '/api/trains/fallback') {
            // Simulate real train data based on rail journal structure
            const currentTime = new Date();
            const baseTime = new Date(currentTime.getTime() - Math.random() * 300000); // Random time within last 5 minutes
            
            // Simulate train movement along the track
            const timeOffset = (currentTime.getTime() % 60000) / 60000; // 0-1 over 1 minute cycle
            
            res.end(JSON.stringify([
                // Express Trains - Following actual railway track
                {
                    id: 'T001',
                    train_no: '12079',
                    name: 'Shatabdi Express',
                    type: 'express',
                    latitude: 12.9784,
                    longitude: 77.5726,
                    speed: 0,
                    status: 'stationary',
                    delay: 0,
                    station: 'SBC',
                    division: 'SWR',
                    recvDatetime: baseTime.toISOString(),
                    event: 'H',
                    loco_no: '12182',
                    loco_type: 'WDG4'
                },
                {
                    id: 'T002',
                    train_no: '12080',
                    name: 'Chamundi Express',
                    type: 'express',
                    latitude: 12.9600 + (timeOffset * 0.01),
                    longitude: 77.5500 + (timeOffset * 0.01),
                    speed: 65,
                    status: 'moving',
                    delay: 0,
                    station: 'KGI',
                    division: 'SWR',
                    recvDatetime: baseTime.toISOString(),
                    event: 'L',
                    loco_no: '12198',
                    loco_type: 'WDG4'
                },
                {
                    id: 'T003',
                    train_no: '12609',
                    name: 'Mysore Express',
                    type: 'express',
                    latitude: 12.9400 + (timeOffset * 0.008),
                    longitude: 77.5200 + (timeOffset * 0.008),
                    speed: 70,
                    status: 'moving',
                    delay: 0,
                    station: 'NYH',
                    division: 'SWR',
                    recvDatetime: baseTime.toISOString(),
                    event: 'L',
                    loco_no: '12215',
                    loco_type: 'WDG4'
                },

                // Passenger Trains - Following railway track alignment
                {
                    id: 'T004',
                    train_no: '16215',
                    name: 'Mysore Passenger',
                    type: 'passenger',
                    latitude: 12.9200 + (timeOffset * 0.006),
                    longitude: 77.4900 + (timeOffset * 0.006),
                    speed: 45,
                    status: 'moving',
                    delay: 3,
                    station: 'RMGM',
                    division: 'SWR',
                    recvDatetime: baseTime.toISOString(),
                    event: 'L',
                    loco_no: '12688',
                    loco_type: 'WDG4'
                },
                {
                    id: 'T005',
                    train_no: '16216',
                    name: 'Bangalore Passenger',
                    type: 'passenger',
                    latitude: 12.9000 + (timeOffset * 0.005),
                    longitude: 77.4600 + (timeOffset * 0.005),
                    speed: 50,
                    status: 'moving',
                    delay: 2,
                    station: 'CPT',
                    division: 'SWR',
                    recvDatetime: baseTime.toISOString(),
                    event: 'L',
                    loco_no: '12717',
                    loco_type: 'WDG4'
                },
                {
                    id: 'T006',
                    train_no: '16591',
                    name: 'Gol Gumbaz Express',
                    type: 'passenger',
                    latitude: 12.8800,
                    longitude: 77.4300,
                    speed: 55,
                    status: 'moving',
                    delay: 1,
                    station: 'MAD',
                    division: 'SWR',
                    recvDatetime: baseTime.toISOString(),
                    event: 'L',
                    loco_no: '12727',
                    loco_type: 'WDG4'
                },
                {
                    id: 'T007',
                    train_no: '16592',
                    name: 'Mysore-Bangalore Express',
                    type: 'passenger',
                    latitude: 12.8600,
                    longitude: 77.4000,
                    speed: 48,
                    status: 'moving',
                    delay: 4,
                    station: 'MYA',
                    division: 'SWR',
                    recvDatetime: baseTime.toISOString(),
                    event: 'L',
                    loco_no: '12735',
                    loco_type: 'WDG4'
                },
                {
                    id: 'T008',
                    train_no: '16217',
                    name: 'Kaveri Express',
                    type: 'passenger',
                    latitude: 12.8400,
                    longitude: 77.3700,
                    speed: 52,
                    status: 'moving',
                    delay: 1,
                    station: 'BID',
                    division: 'SWR',
                    recvDatetime: baseTime.toISOString(),
                    event: 'L',
                    loco_no: '12742',
                    loco_type: 'WDG4'
                },
                {
                    id: 'T009',
                    train_no: '16218',
                    name: 'Tippu Express',
                    type: 'passenger',
                    latitude: 12.8200,
                    longitude: 77.3400,
                    speed: 46,
                    status: 'moving',
                    delay: 2,
                    station: 'Y',
                    division: 'SWR',
                    recvDatetime: baseTime.toISOString(),
                    event: 'L',
                    loco_no: '12750',
                    loco_type: 'WDG4'
                },
                {
                    id: 'T010',
                    train_no: '16593',
                    name: 'Mysore City Express',
                    type: 'passenger',
                    latitude: 12.8000,
                    longitude: 77.3100,
                    speed: 44,
                    status: 'moving',
                    delay: 3,
                    station: 'BDRL',
                    division: 'SWR',
                    recvDatetime: baseTime.toISOString(),
                    event: 'L',
                    loco_no: '12758',
                    loco_type: 'WDG4'
                },
                {
                    id: 'T011',
                    train_no: '16219',
                    name: 'Chamundi Hills Express',
                    type: 'passenger',
                    latitude: 12.7800,
                    longitude: 77.2800,
                    speed: 49,
                    status: 'moving',
                    delay: 1,
                    station: 'PANP',
                    division: 'SWR',
                    recvDatetime: baseTime.toISOString(),
                    event: 'L',
                    loco_no: '12765',
                    loco_type: 'WDG4'
                },
                {
                    id: 'T012',
                    train_no: '16220',
                    name: 'Mysore Palace Express',
                    type: 'passenger',
                    latitude: 12.7600,
                    longitude: 77.2500,
                    speed: 47,
                    status: 'moving',
                    delay: 2,
                    station: 'S',
                    division: 'SWR',
                    recvDatetime: baseTime.toISOString(),
                    event: 'L',
                    loco_no: '12772',
                    loco_type: 'WDG4'
                },
                {
                    id: 'T013',
                    train_no: '16594',
                    name: 'Mysore Junction Express',
                    type: 'passenger',
                    latitude: 12.7400,
                    longitude: 77.2200,
                    speed: 43,
                    status: 'moving',
                    delay: 4,
                    station: 'NHY',
                    division: 'SWR',
                    recvDatetime: baseTime.toISOString(),
                    event: 'L',
                    loco_no: '12780',
                    loco_type: 'WDG4'
                },
                {
                    id: 'T014',
                    train_no: '16221',
                    name: 'Bangalore City Express',
                    type: 'passenger',
                    latitude: 12.7200,
                    longitude: 77.1900,
                    speed: 51,
                    status: 'moving',
                    delay: 0,
                    station: 'KNDV',
                    division: 'SWR',
                    recvDatetime: baseTime.toISOString(),
                    event: 'L',
                    loco_no: '12785',
                    loco_type: 'WDG4'
                },
                {
                    id: 'T015',
                    train_no: '16595',
                    name: 'Mysore Fast Passenger',
                    type: 'passenger',
                    latitude: 12.7000,
                    longitude: 77.1600,
                    speed: 53,
                    status: 'moving',
                    delay: 1,
                    station: 'HNK',
                    division: 'SWR',
                    recvDatetime: baseTime.toISOString(),
                    event: 'L',
                    loco_no: '12790',
                    loco_type: 'WDG4'
                }
            ]));
    } else if (req.url === '/api/conflicts') {
        res.end(JSON.stringify([]));
    } else if (req.url === '/api/suggestions') {
        res.end(JSON.stringify([]));
    } else {
        res.end(JSON.stringify({ 
            message: 'Rail Radar API',
            endpoints: ['/api/health', '/api/trains', '/api/conflicts', '/api/suggestions']
        }));
    }
});

// Fallback train data function with proper track alignment
function getFallbackTrainData() {
    const currentTime = new Date();
    const baseTime = new Date(currentTime.getTime() - Math.random() * 300000);
    const timeOffset = (currentTime.getTime() % 60000) / 60000;
    
    // Railway track coordinates from Bangalore to Mysuru (matching Rail Journal precision)
    const trackCoordinates = [
        { lat: 12.9784, lng: 77.5726, station: 'SBC', name: 'Bangalore City Jn' },
        { lat: 12.9700, lng: 77.5600, station: 'KGI', name: 'Kengeri' },
        { lat: 12.9500, lng: 77.5400, station: 'NYH', name: 'Nayandahalli' },
        { lat: 12.9300, lng: 77.5200, station: 'RMGM', name: 'Ramanagaram' },
        { lat: 12.9100, lng: 77.5000, station: 'CPT', name: 'Channapatna' },
        { lat: 12.8900, lng: 77.4800, station: 'MAD', name: 'Maddur' },
        { lat: 12.8700, lng: 77.4600, station: 'MYA', name: 'Mandya' },
        { lat: 12.8500, lng: 77.4400, station: 'BID', name: 'Bidadi' },
        { lat: 12.8300, lng: 77.4200, station: 'Y', name: 'Yeliyur' },
        { lat: 12.8100, lng: 77.4000, station: 'BDRL', name: 'Bidadi Road' },
        { lat: 12.7900, lng: 77.3800, station: 'PANP', name: 'Pandavapura' },
        { lat: 12.7700, lng: 77.3600, station: 'S', name: 'Srirangapatna' },
        { lat: 12.7500, lng: 77.3400, station: 'NHY', name: 'Naganahalli' },
        { lat: 12.7300, lng: 77.3200, station: 'KNDV', name: 'Kundanahalli' },
        { lat: 12.7100, lng: 77.3000, station: 'HNK', name: 'Hinkal' },
        { lat: 12.6900, lng: 77.2800, station: 'MYS', name: 'Mysuru Jn' }
    ];
    
    const trains = [];
    
    // Generate trains positioned along the track (Rail Journal style)
    trackCoordinates.forEach((coord, index) => {
        if (index < 15) { // Limit to 15 trains
            // More precise positioning like Rail Journal
            const trainOffset = (timeOffset + index * 0.15) % 1; // Better spread
            const nextIndex = (index + 1) % trackCoordinates.length;
            const nextCoord = trackCoordinates[nextIndex];
            
            // Precise interpolation for track alignment
            const lat = coord.lat + (nextCoord.lat - coord.lat) * trainOffset;
            const lng = coord.lng + (nextCoord.lng - coord.lng) * trainOffset;
            
            // Add small random offset to simulate real train positioning
            const latOffset = (Math.random() - 0.5) * 0.001; // Very small offset
            const lngOffset = (Math.random() - 0.5) * 0.001; // Very small offset
            
            trains.push({
                id: `T${String(index + 1).padStart(3, '0')}`,
                train_no: ['12079', '12080', '12609', '12610', '16215', '16216', '16591', '16592', '16217', '16218', '16219', '16220', '16593', '16594', '16595'][index],
                name: ['Shatabdi Express', 'Chamundi Express', 'Mysore Express', 'Mysore Express', 'Mysore Passenger', 'Bangalore Passenger', 'Gol Gumbaz Express', 'Mysore-Bangalore Express', 'Kaveri Express', 'Tippu Express', 'Chamundi Hills Express', 'Mysore Palace Express', 'Mysore City Express', 'Mysore Junction Express', 'Mysore Fast Passenger'][index],
                type: index < 4 ? 'express' : 'passenger',
                latitude: lat + latOffset,
                longitude: lng + lngOffset,
                speed: Math.floor(Math.random() * 60) + 30,
                status: 'moving',
                delay: Math.floor(Math.random() * 5),
                station: coord.station,
                division: 'SWR',
                recvDatetime: baseTime.toISOString(),
                event: 'L',
                loco_no: `L${Math.floor(Math.random() * 100000)}`,
                loco_type: 'WDG4'
            });
        }
    });
    
    return trains;
}

const PORT = 5000;
server.listen(PORT, () => {
    console.log(`🚂 Rail Radar Backend running on port ${PORT}`);
    console.log(`📊 Test: http://localhost:${PORT}/api/health`);
    console.log(`🚂 Live Trains: http://localhost:${PORT}/api/trains`);
    console.log(`🔄 Fallback: http://localhost:${PORT}/api/trains/fallback`);
});

// Keep the server running
process.on('SIGINT', () => {
    console.log('\n🛑 Shutting down server...');
    server.close(() => {
        console.log('Server closed');
        process.exit(0);
    });
});
