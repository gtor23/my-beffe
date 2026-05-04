import { describe, it, expect, jest } from "@jest/globals";
import { resolvers } from "../resolvers.js";
import { resolversAppointmentsMocks, resolversInvoicesMocks } from "./resolvers.mocks.js";
import apiClient from "../api/client.js";

jest.mock("../api/client.js");

describe ("Query Resolvers", () => {
    it('should return a list of appointments', async() => {
        const spy = jest.spyOn(apiClient, 'get');
        spy.mockResolvedValue({ data: resolversAppointmentsMocks });

        const results = await(resolvers.Query as any).appointments();
        
        expect(spy).toHaveBeenCalled();
        expect(results.length).toBeGreaterThan(0);
        expect(results[0]).toHaveProperty('patientId')
        
        spy.mockRestore();
    });

    it('should return a list of invoices', async() => {
        const spy = jest.spyOn(apiClient, 'get');
        spy.mockResolvedValue({ data: resolversInvoicesMocks });

        const results = await(resolvers.Query as any).invoices();

        expect(spy).toHaveBeenCalled();
        expect(results.length).toBeGreaterThan(0);
        expect(results[0]).toHaveProperty('amount');
        
        spy.mockRestore();
    });
});