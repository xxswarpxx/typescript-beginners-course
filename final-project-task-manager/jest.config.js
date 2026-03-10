module.exports = {
    preset: 'ts-jest',
    testEnvironment: 'node',
    roots: ['<rootDir>/src'],
    testMatch: ['**/__tests__/**/*.ts', '**/?(*.)+(spec|test).ts'],
    collectCoverageFrom: [
        'src/**/*.ts',
        '!src/**/*.d.ts',
        '!src/**/index.ts',
        '!src/**/*.interface.ts',
        '!src/types/**/*.ts'
    ],
    coverageDirectory: 'coverage',
    coverageReporters: ['text', 'lcov', 'clover'],
    coverageThreshold: {
        global: {
            branches: 80,
            functions: 80,
            lines: 80,
            statements: 80
        }
    },
    moduleNameMapper: {
        '^@/(.*)$': '<rootDir>/src/$1',
        '^@classes/(.*)$': '<rootDir>/src/classes/$1',
        '^@interfaces/(.*)$': '<rootDir>/src/interfaces/$1',
        '^@types/(.*)$': '<rootDir>/src/types/$1',
        '^@decorators/(.*)$': '<rootDir>/src/decorators/$1',
        '^@utils/(.*)$': '<rootDir>/src/utils/$1',
        '^@errors/(.*)$': '<rootDir>/src/errors/$1'
    },
    setupFilesAfterEnv: ['<rootDir>/tests/setup.ts'],
    verbose: true,
    testTimeout: 10000
};