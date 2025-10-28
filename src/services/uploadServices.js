import { apiService } from "@/lib/helper";

export const uploadServices = {
  imageUpload: async (credentials) => {
    return apiService.post('/upload-image');
  },
};