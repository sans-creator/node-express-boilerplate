module.exports = {
  testEnvironment: 'node',
  testEnvironmentOptions: {
    NODE_ENV: 'test',
  },
  restoreMocks: true,
  transform: {
    '/node_modules/(superagent|formidable|supertest)/.*\\.[cm]?js$': '<rootDir>/jest.node-prefix-transformer.js',
    '\\.js$': 'babel-jest',
  },
  transformIgnorePatterns: ['/node_modules/(?!(superagent|formidable|supertest)/)'],
  coveragePathIgnorePatterns: ['node_modules', 'src/config', 'src/app.js', 'tests'],
  coverageReporters: ['text', 'lcov', 'clover', 'html'],
};
