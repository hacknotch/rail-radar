# Rail Radar - Smart Railway Decision-Support System

A real-time railway management system for the SIH hackathon, focusing on maximizing throughput between Bengaluru Junction and Mysuru Junction.

## Features

- 🗺️ **Interactive Map**: Live railway section map with stations and train positions
- 🚂 **Real-time Tracking**: Simulated live train data with position updates
- ⚠️ **Conflict Detection**: Automatic detection of train conflicts on shared blocks
- 💡 **Smart Suggestions**: AI-powered recommendations for conflict resolution
- 🎮 **Simulation Mode**: Trigger artificial delays and observe system response
- 📊 **Controller Dashboard**: Real-time monitoring and decision support

## Tech Stack

- **Frontend**: React 18, Tailwind CSS, Leaflet.js
- **Backend**: Node.js, Express.js
- **Real-time**: WebSocket for live updates
- **Maps**: OpenStreetMap via Leaflet

## Quick Start

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Installation

1. **Clone and install dependencies:**
```bash
git clone <repository-url>
cd rail-radar
npm run install-all
```

2. **Start the development servers:**
```bash
npm run dev
```

This will start:
- Frontend on http://localhost:3000
- Backend API on http://localhost:5000

3. **Start the train simulator:**
```bash
npm run simulator
```

### Project Structure

```
rail-radar/
├── frontend/                 # React frontend
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── services/        # API services
│   │   └── App.js          # Main app component
│   └── package.json
├── backend/                 # Node.js backend
│   ├── routes/             # API routes
│   ├── services/           # Business logic
│   ├── simulator/          # Train simulation
│   └── server.js           # Express server
└── package.json            # Root package.json
```

## API Endpoints

### Trains
- `GET /api/trains` - Get all trains
- `GET /api/trains/:id` - Get specific train
- `PUT /api/trains/:id/position` - Update train position

### Conflicts
- `GET /api/conflicts` - Get active conflicts
- `GET /api/conflicts/:id` - Get specific conflict

### Suggestions
- `GET /api/suggestions` - Get system suggestions
- `POST /api/suggestions/:id/accept` - Accept suggestion
- `POST /api/suggestions/:id/override` - Override suggestion

### Simulation
- `POST /api/simulation/trigger` - Trigger artificial delay
- `POST /api/simulation/reset` - Reset simulation

## Usage

### Controller Dashboard
1. **Map View**: Monitor train positions in real-time
2. **Conflict Panel**: View active conflicts with severity levels
3. **Suggestion Panel**: Review and act on system recommendations

### Simulation Mode
1. Use the simulation API to trigger delays
2. Observe how the system detects conflicts
3. Watch suggestions update in real-time
4. Test different scenarios for conflict resolution

### Example API Calls

```bash
# Trigger a 10-minute delay for Train T001
curl -X POST http://localhost:5000/api/simulation/trigger \
  -H "Content-Type: application/json" \
  -d '{"delayType": "mechanical", "trainId": "T001", "duration": 10}'

# Get current train positions
curl http://localhost:5000/api/trains

# Get active conflicts
curl http://localhost:5000/api/conflicts
```

## Algorithm Details

### Conflict Detection
- Proximity-based detection (trains within 1km)
- Real-time position monitoring
- Severity classification (high/medium/low)

### Suggestion Engine
- Priority-based resolution (Express > Passenger)
- Delay minimization algorithm
- Greedy optimization for throughput

### Train Movement Simulation
- Realistic speed calculations
- Station-to-station progression
- Delay impact modeling

## Development

### Adding New Features
1. **Frontend**: Add components in `frontend/src/components/`
2. **Backend**: Add routes in `backend/routes/` and services in `backend/services/`
3. **Simulation**: Modify `backend/simulator/trainSimulator.js`

### Customizing the Map
- Update station coordinates in `backend/services/dataService.js`
- Modify railway line paths in `frontend/src/components/MapView.js`

## Demo Scenarios

1. **Normal Operation**: All trains running on schedule
2. **Single Delay**: One train delayed, observe conflict detection
3. **Multiple Conflicts**: Multiple trains delayed simultaneously
4. **Priority Resolution**: Express vs Passenger train conflicts

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - see LICENSE file for details

## Team

Built for SIH (Smart India Hackathon) 2024

