module.exports = {
  testEnvironment: 'jsdom',
  roots: ['<rootDir>/src'],
  setupFilesAfterEnv: ['<rootDir>/src/test/setup.ts'],
  transform: { '^.+\\.[jt]sx?$': '<rootDir>/scripts/jest-transform.cjs' },
  clearMocks: true,
};
