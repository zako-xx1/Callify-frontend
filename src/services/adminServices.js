import { apiService } from "@/lib/helper";

export const adminServices = {
  getRecentCreators: async () => {
    return apiService.get('/api/admin/dashboard', {
      useToken: true,
      withCredentials: true
    });
  },
  getFaqsList: async () => {
    return apiService.get('/api/admin/query/faqs', {
      useToken: true,
      withCredentials: true
    });
  },
  getCreators: async (status) => {
    return apiService.get(`/api/admin/creator/list?status=${status}`, {
      useToken: true,
      withCredentials: true
    });
  },
  getContactList: async () => {
    return apiService.get('/api/admin/query/contactus', {
      useToken: true,
      withCredentials: true
    });
  },
  getUsers: async (status) => {
    return apiService.get(`/api/admin/user/list`, {
      useToken: true,
      withCredentials: true
    });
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
  },
  upadteCreatorProfile: async (body) => {
    console.log('update creator profile called with params:', body);
    return apiService.put('/api/admin/update/status', body, {
      useToken: true,
      withCredentials: true
    })
  },
  upadteUserProfile: async ({status, id}) => {
    console.log('update creator profile called with params:');
    return apiService.put(`/api/admin/${status}/user/${id}`, {
      useToken: true,
      withCredentials: true
    })
  }
};