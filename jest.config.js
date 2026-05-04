/** @type {import('ts-jest').JestConfigWithTsJest} */

export default {
    preset: 'ts-jest/presets/default-esm',
    testEnvironment: 'node',
    setupFiles: ['./jest.setup.ts'],
    moduleNameMapper: {
        // Allow Jest to handle .ts files
        '^(\\.{1,2}/.*)\\.js$': '$1',
    },
    transform: {
        '^.+\\.tsx?$': [
            'ts-jest',
            {
                useESM: true,
            }
        ]
    }
};