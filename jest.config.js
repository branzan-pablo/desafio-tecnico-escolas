/** @type {import('jest').Config} */
module.exports = {
  // The unit tests target pure logic (database, validation schemas, mappers),
  // so they run in a plain Node environment. This keeps them fast and avoids the
  // React Native / Expo test harness, which is only needed for component tests.
  testEnvironment: 'node',
  testMatch: ['<rootDir>/src/**/*.test.ts', '<rootDir>/src/**/*.test.tsx'],
  transform: {
    '^.+\\.[jt]sx?$': [
      'babel-jest',
      {
        configFile: false,
        babelrc: false,
        presets: [
          ['@babel/preset-env', { targets: { node: 'current' } }],
          '@babel/preset-typescript',
        ],
      },
    ],
  },
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/src/$1',
  },
};
