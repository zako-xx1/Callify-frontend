import { apiService } from "@/lib/helper";

export const userServices = {
    updateProfile: async (body) => {
        console.log(body, "the body i am sending");
        
        return apiService.put('/v1/users/update-info', body, {
            useToken: true,
            withCredentials: true
        });
    },
    askQuestion: async (body) => {
        return apiService.post('/v1/users/ask-question', body, {
            useToken: true,
            withCredentials: true
        });
    },
    getMyDtails: async () => {
        return apiService.get('/v1/users/detail', {
            useToken: true,
            withCredentials: true
        })
    },
    createContact: async (body) => {
        return apiService.post('/v1/contact-us', body)
    }
};