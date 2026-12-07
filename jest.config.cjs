module.exports = {
  testEnvironment: 'jsdom',
  roots: ['<rootDir>/src'],
  setupFilesAfterEnv: ['<rootDir>/src/test/setup.ts'],
  transform: {
    '^.+\\.(?:[jt]sx?|mjs)$': '<rootDir>/scripts/jest-transform.cjs',
  },
  transformIgnorePatterns: [
    '/node_modules/(?!(react-router|@remix-run/route-pattern|cookie-es)/)',
  ],
  clearMocks: true,
};
