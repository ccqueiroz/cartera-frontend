import nextJest from 'next/jest.js';

const createJestConfig = nextJest({ dir: './' });

export default createJestConfig({
  passWithNoTests: true,
  testMatch: ['**/*.spec.ts?(x)'],
});
