module.exports = {
  testEnvironment: 'node',
  testEnvironmentOptions: {
    NODE_ENV: 'test',
  },
  restoreMocks: true,
  // Jest 26 does not understand the `node:` prefix used by Express 5 dependencies.
  moduleNameMapper: {
    '^node:(.*)$': '<rootDir>/jest-node-shims/$1.js',
  },
  coveragePathIgnorePatterns: ['node_modules', 'src/config', 'src/app.js', 'tests'],
  coverageReporters: ['text', 'lcov', 'clover', 'html'],
};
