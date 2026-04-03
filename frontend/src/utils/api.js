import axios from 'axios';

// Create an Axios instance with base URL configuration
export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Example API calls
export const contactService = {
  submitForm: async (data) => {
    try {
      const response = await api.post('/api/contact', data);
      return response.data;
    } catch (error) {
      console.error('Contact form submission error:', error);
      throw error;
    }
  }
};
