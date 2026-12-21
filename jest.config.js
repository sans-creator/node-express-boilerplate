module.exports = {
  testEnvironment: 'node',
  testEnvironmentOptions: {
    NODE_ENV: 'test',
  },
  restoreMocks: true,
<<<<<<< ours
  resolver: '<rootDir>/jest.resolver.js',
=======
  moduleNameMapper: {
    '^node:(util|net|buffer|crypto)$': '<rootDir>/jest-node-core/$1.js',
  },
>>>>>>> theirs
  coveragePathIgnorePatterns: ['node_modules', 'src/config', 'src/app.js', 'tests'],
  coverageReporters: ['text', 'lcov', 'clover', 'html'],
};
