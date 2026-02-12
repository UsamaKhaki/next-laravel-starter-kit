import baseConfig from '@repo/eslint-config/base';

/** @type {import("eslint").Linter.Config[]} */
export default [
  ...baseConfig,
  {
    ignores: ['**/next-env.d.ts'],
  },
  // NestJS DI requires runtime class references — type-only imports
  // are erased at compile time and break dependency injection.
  {
    files: ['apps/api/**/*.ts'],
    rules: {
      '@typescript-eslint/consistent-type-imports': 'off',
    },
  },
];
