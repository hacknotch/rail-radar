import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

export const fetchTrainData = async () => {
  try {
    const response = await api.get('/trains');
    return response.data;
  } catch (error) {
    console.error('Error fetching train data:', error);
    throw error;
  }
};

export const fetchConflicts = async () => {
  try {
    const response = await api.get('/conflicts');
    return response.data;
  } catch (error) {
    console.error('Error fetching conflicts:', error);
    throw error;
  }
};

export const fetchSuggestions = async () => {
  try {
    const response = await api.get('/suggestions');
    return response.data;
  } catch (error) {
    console.error('Error fetching suggestions:', error);
    throw error;
  }
};

export const acceptSuggestion = async (suggestionId) => {
  try {
    const response = await api.post(`/suggestions/${suggestionId}/accept`);
    return response.data;
  } catch (error) {
    console.error('Error accepting suggestion:', error);
    throw error;
  }
};

export const overrideSuggestion = async (suggestionId) => {
  try {
    const response = await api.post(`/suggestions/${suggestionId}/override`);
    return response.data;
  } catch (error) {
    console.error('Error overriding suggestion:', error);
    throw error;
  }
};

export const triggerSimulation = async (delayType, trainId) => {
  try {
    const response = await api.post('/simulation/trigger', {
      delayType,
      trainId
    });
    return response.data;
  } catch (error) {
    console.error('Error triggering simulation:', error);
    throw error;
  }
};

