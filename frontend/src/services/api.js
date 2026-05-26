import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const apiService = {
  // Matches endpoints
  getMatches: async () => {
    const response = await apiClient.get('/matches');
    return response.data;
  },

  getMatchById: async (id) => {
    const response = await apiClient.get(`/matches/${id}`);
    return response.data;
  },

  generateMatchSummary: async (id) => {
    const response = await apiClient.post(`/matches/${id}/summary`);
    return response.data;
  },

  // Players endpoints
  getPlayers: async (filters = {}) => {
    const response = await apiClient.get('/players', { params: filters });
    return response.data;
  },

  // Leaderboards endpoints
  getOrangeCap: async () => {
    const response = await apiClient.get('/leaderboard/orange-cap');
    return response.data;
  },

  getPurpleCap: async () => {
    const response = await apiClient.get('/leaderboard/purple-cap');
    return response.data;
  },

  getEconomyRate: async () => {
    const response = await apiClient.get('/leaderboard/economy-rate');
    return response.data;
  },

  // Points Table endpoint
  getPointsTable: async () => {
    const response = await apiClient.get('/points-table');
    return response.data;
  },

  // Health endpoint
  getHealth: async () => {
    const response = await apiClient.get('/health');
    return response.data;
  }
};
