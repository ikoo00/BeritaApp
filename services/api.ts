import axios from 'axios';
import Constants from 'expo-constants';

const API_KEY = Constants.expoConfig?.extra?.newsApiKey;
const BASE_URL = Constants.expoConfig?.extra?.newsApiBaseUrl || 'https://newsapi.org/v2';

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    'X-Api-Key': API_KEY,
  },
});

export default api;
