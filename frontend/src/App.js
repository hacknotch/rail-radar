import React, { useState, useEffect } from 'react';
import MapView from './components/MapView';
import ConflictPanel from './components/ConflictPanel';
import SuggestionPanel from './components/SuggestionPanel';
import Header from './components/Header';
import { fetchTrainData, fetchConflicts, fetchSuggestions } from './services/api';

function App() {
  const [trains, setTrains] = useState([]);
  const [conflicts, setConflicts] = useState([]);
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [trainsData, conflictsData, suggestionsData] = await Promise.all([
          fetchTrainData(),
          fetchConflicts(),
          fetchSuggestions()
        ]);
        
        setTrains(trainsData);
        setConflicts(conflictsData);
        setSuggestions(suggestionsData);
        setLoading(false);
      } catch (error) {
        console.error('Error loading data:', error);
        setLoading(false);
      }
    };

    loadData();
    
    // Update data every 5 seconds
    const interval = setInterval(loadData, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleSuggestionAccept = async (suggestionId) => {
    try {
      // API call to accept suggestion
      console.log('Accepting suggestion:', suggestionId);
      // Refresh data after accepting
      const [conflictsData, suggestionsData] = await Promise.all([
        fetchConflicts(),
        fetchSuggestions()
      ]);
      setConflicts(conflictsData);
      setSuggestions(suggestionsData);
    } catch (error) {
      console.error('Error accepting suggestion:', error);
    }
  };

  const handleSuggestionOverride = async (suggestionId) => {
    try {
      // API call to override suggestion
      console.log('Overriding suggestion:', suggestionId);
      // Refresh data after overriding
      const [conflictsData, suggestionsData] = await Promise.all([
        fetchConflicts(),
        fetchSuggestions()
      ]);
      setConflicts(conflictsData);
      setSuggestions(suggestionsData);
    } catch (error) {
      console.error('Error overriding suggestion:', error);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-xl">Loading Railway System...</div>
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col bg-gray-100">
      <Header />
      <div className="flex-1 flex">
        <div className="flex-1">
          <MapView trains={trains} conflicts={conflicts} />
        </div>
        <div className="w-96 bg-white shadow-lg flex flex-col">
          <ConflictPanel conflicts={conflicts} />
          <SuggestionPanel 
            suggestions={suggestions}
            onAccept={handleSuggestionAccept}
            onOverride={handleSuggestionOverride}
          />
        </div>
      </div>
    </div>
  );
}

export default App;

