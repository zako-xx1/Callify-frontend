import { apiService } from "@/lib/helper";

export const authService = {
  login: async (credentials) => {
    return apiService.post('/v1/users/login', credentials);
  },
  sendOtp: async (body) => {
    return apiService.post('/v1/users/send-otp', body);
  },
  verifyOtp: async (body) => {
    return apiService.post('/v1/users/verify-otp', body);
  },
  signup: async (userData) => {
    // console.log(userData.savedForm, userData.token, "till here");

    return apiService.post('/v1/users/signup', userData.savedForm, { headers: { 'authorization': `Bearer ${userData.token}` } });
  },
  creator: async (userData) => {
    return apiService.post('/v1/users/signup', userData.payload, { headers: { 'authorization': `Bearer ${userData.token}` } });
  },
  adminLogin: async (userData) => {
    return apiService.post('/api/admin/login', userData);
  },

};