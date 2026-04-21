import { describe, it, expect, jest } from "@jest/globals";
import { resolvers } from "../resolvers.js";
import axios from "axios";
import { resolverMocks } from "./resolvers.mocks.js";

jest.mock("axios");

describe ("Query Resolvers", () => {
    it('should return a list of appointments', async() => {
        const spy = jest.spyOn(axios, 'get');
        spy.mockResolvedValue({ data: resolverMocks });

        const results = await(resolvers.Query as any).appointments();

        console.log('Test Results:', results);
        
        expect(spy).toHaveBeenCalled();
        expect(results.length).toBeGreaterThan(0);
        expect(results[0]).toHaveProperty('patientId')
        
        spy.mockRestore();
    })
});