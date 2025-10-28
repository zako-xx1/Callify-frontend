import axios from 'axios';
import { API_URL } from './config';
import useAuthStore from '@/store/authStore';
import Cookies from 'js-cookie';

// Create axios instance with default config
const api = axios.create({
    baseURL: API_URL,
    timeout: 5000,
    headers: {
        'Content-Type': 'application/json'
    },
});

// Request interceptor
api.interceptors.request.use(
    (config) => {
        // Get token from localStorage or cookies if needed
        const token = localStorage.getItem('accessToken');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

// Response interceptor
api.interceptors.response.use(
    (response) => response,
    (error) => {
        // Handle common errors
        if (error.response) {
            // Handle specific status codes
            switch (error.response.status) {
                case 401:
                    // Unauthorized - redirect to login
                    // You might want to dispatch a logout action or redirect
                    localStorage.removeItem('accessToken');
                    console.log('Token expired or unauthorized. Logging out...');
                    Cookies.remove('callify-auth-storage');
                    window.location.href = '/';

                    break;
                case 403:
                    // Forbidden
                    console.error('You do not have permission to access this resource');
                    break;
                case 500:
                    console.error('Server error occurred');
                    break;
                default:
                    break;
            }
        }
        return Promise.reject(error);
    }
);


// Handler for FormData
const handleFormData = (config, data) => {
    if (data instanceof FormData) {
        if (!config.headers) {
            config.headers = {};
        }
        config.headers['Content-Type'] = 'multipart/form-data'
    }
    return config
}

// Helper methods for common API operations
export const apiService = {
    getAuthToken: () => {
        try {
            return useAuthStore.getState().getToken();
        } catch (error) {
            console.error('Error getting auth token:', error);
            return null;
        }
    },
    post: async (url, data = {}, options = {}) => {
        try {
            const config = {
                ...options,
                withCredentials: options.withCredentials === true
            };

            // Add Authorization header if specified
            if (options.useToken) {
                // Use the helper method instead of direct localStorage access
                const token = apiService.getAuthToken();
                console.log(token, "token form APi services");

                if (token && !config.headers) {
                    config.headers = {};
                }
                if (token) {
                    config.headers = {
                        ...config.headers,
                        'authorization': `Bearer ${token}`
                    };
                }
            }

            const response = await api.post(url, data, config);
            return response.data;
        } catch (error) {
            console.error(`POST ${url} failed:`, error);
            throw error;
        }
    },

    get: async (url, options = {}) => {
        try {
           
            const config = {
                ...options,
                withCredentials: options.withCredentials == true
            };
            // Add Authorization header if specified
            if (options.useToken) {
                const token = localStorage.getItem('accessToken');
                if (token && !config.headers) {
                    config.headers = {};
                }
                if (token) {
                    config.headers = {
                        ...config.headers,
                        'authorization': `Bearer ${token}`
                    };
                }
            }

            const response = await api.get(url, config);
            return response.data;
        } catch (error) {
            throw error;
        }
    },
    // get: async (url, options = {}) => {
    //     try {
    //         const config = {
    //             ...options,
    //             withCredentials: options.withCredentials === true
    //         };

    //         // Add Authorization header if specified
    //         if (options.useToken) {
    //             const token = localStorage.getItem('accessToken');
    //             if (token && !config.headers) {
    //                 config.headers = {};
    //             }
    //             if (token) {
    //                 config.headers = {
    //                     ...config.headers,
    //                     'authorization': `Bearer ${token}`
    //                 };
    //             }
    //         }

    //         const response = await api.get(url, config);
    //         return response.data;
    //     } catch (error) {
    //         console.error(`GET ${url} failed:`, error);
    //         throw error;
    //     }
    // },

    // Update other methods (put, delete, patch) similarly
    put: async (url, data = {}, options = {}) => {
        try {
            const config = {
                ...options,
                withCredentials: options.withCredentials === true
            };

            if (options.useToken) {
                const token = apiService.getAuthToken();
                if (token && !config.headers) {
                    config.headers = {};
                }
                if (token) {
                    config.headers = {
                        ...config.headers,
                        'authorization': `Bearer ${token}`
                    };
                }
            }

            handleFormData(config, data)

            const response = await api.put(url, data, config);
            return response.data;
        } catch (error) {
            console.error(`PUT ${url} failed:`, error);
            throw error;
        }
    },

    delete: async (url, options = {}) => {
        try {
            const config = {
                ...options,
                withCredentials: options.withCredentials === true
            };

            if (options.useToken) {
                const token = localStorage.getItem('accessToken');
                if (token && !config.headers) {
                    config.headers = {};
                }
                if (token) {
                    config.headers = {
                        ...config.headers,
                        'Authorization': `Bearer ${token}`
                    };
                }
            }

            const response = await api.delete(url, config);
            return response.data;
        } catch (error) {
            console.error(`DELETE ${url} failed:`, error);
            throw error;
        }
    },

    patch: async (url, data = {}, options = {}) => {
        try {
            const config = {
                ...options,
                withCredentials: options.withCredentials === true
            };

            if (options.useToken) {
                const token = localStorage.getItem('accessToken');
                if (token && !config.headers) {
                    config.headers = {};
                }
                if (token) {
                    config.headers = {
                        ...config.headers,
                        'Authorization': `Bearer ${token}`
                    };
                }
            }

            const response = await api.patch(url, data, config);
            return response.data;
        } catch (error) {
            console.error(`PATCH ${url} failed:`, error);
            throw error;
        }
    }
};

// Export both the raw axios instance and the helper methods
export default api;