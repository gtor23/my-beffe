import axios from 'axios';

if (!process.env.MOCKACHINO_API_BASE) {
    throw new Error("CRITICAL ERROR: MOCKACHINO_API_BASE environment variable is not set.");
};

const apiClient = axios.create({
    baseURL: process.env.MOCKACHINO_API_BASE,
    timeout: 5000 // 5 seconds timeout
});

apiClient.interceptors.response.use(
    (response) => response,
    (error) => {
        // Internal Logging for debugging purposes
        const status = error.response?.status || 'NETWORK_ERROR';
        console.error(`[Downstream API Error] ${status}: ${error.message}`);

        //We reject here to let the resolver handle fallback
        return Promise.reject(error);
    }
);

export default apiClient;