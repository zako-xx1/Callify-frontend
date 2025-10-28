import { apiService } from "@/lib/helper";

export const creatorServices = {
  getCreators: async (body) => {
    console.log(body, "Body fromservices");
    return apiService.post('/v1/creators', body);
  },
  getExploreCreator: async () => {
    return apiService.get('/v1/exploreCreators');
  },
  updateCreatorAvalability: async (body) => {
    return apiService.post('/v1/users/availability-slot', body, {
      useToken: true,
      withCredentials: true
    });
  },

  getCreatorsList: async () => {
    return apiService.get('/v1/creator/names');
  },

  getCreatorsById: async (id) => {

    return apiService.get(`/v1/creatorDetails/${id}`);
  },
  getCreatorsSlotsById: async (id, day, timeZone) => {
    console.log("checking ID has reached? with day", id, day);
    return apiService.get(`/v1/users/${id}/availability/${day}?timeZone=${timeZone}`);
  },
  getMyAvailability: async (query) => {
    return apiService.get(`/v1/users/my-availability?timeZone=${query.timeZone}`,  {
      useToken: true,
      withCredentials: true
    });
  },
};