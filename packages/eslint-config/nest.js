import baseConfig from './base.js';
import globals from 'globals';

/** @type {import("eslint").Linter.Config[]} */
export default [
  ...baseConfig,
  {
    languageOptions: {
      globals: {
        ...globals.node,
      },
    },
    rules: {
      '@typescript-eslint/no-floating-promises': 'off',
      // NestJS DI requires runtime class references — type-only imports
      // are erased at compile time and break dependency injection.
      '@typescript-eslint/consistent-type-imports': 'off',
    },
  },
];
