import { apiService } from "@/lib/helper";

export const bookingServices = {
  createBooking: async () => {
    return apiService.post('/v1/bookings/create/booking', { withCredentials: true });
  },
  getMyBookings: async (params) => {
    console.log('getMyBookings called with params:', params);

    const endpoint = params.status === 'Completed'
      ? '/v1/bookings/my-bookings/completed'
      : '/v1/bookings/my-bookings/upcoming';
    console.log('Using endpoint:', endpoint);

    return apiService.get(endpoint, {
      useToken: true,
      withCredentials: true
    })
  }
};