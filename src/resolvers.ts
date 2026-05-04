import apiClient from './api/client.js';
import type { Appointment, Invoice } from './types.ts';

if (!process.env.MOCKACHINO_API_BASE) {
  throw new Error("CRITICAL ERROR: MOCKACHINO_API_BASE environment variable is not set.");
}

export const resolvers = {
  Query: {
    appointments: async (): Promise<Appointment[]> => {
      try {
        const { data } = await apiClient.get('/appointments', {
          name: 'Appointments'
        });
        return data.appointments || [];
      } catch (error) {
        //Interceptor will log the error, we just return an empty array here to allow the server to continue running
        return [];
      }
    },
    invoices: async (): Promise<Invoice[]> => {
      try {
        const { data } = await apiClient.get('/billing', {
          name: 'Invoices'
        });
        return data.invoices || [];
      } catch (error) {
        return [];
      }
    },
  },
};
