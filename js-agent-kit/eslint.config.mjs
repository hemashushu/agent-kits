// ==============================================================================
// ESLint 9+ Flat Config Guardrails for JS / Node.js Projects
// ==============================================================================
// Requires: npm install --save-dev eslint @eslint/js
// Run with: npx eslint . --max-warnings=0
// ==============================================================================

import js from '@eslint/js';

const nodeGlobals = {
  AbortController: 'readonly',
  AbortSignal: 'readonly',
  Buffer: 'readonly',
  URL: 'readonly',
  URLSearchParams: 'readonly',
  clearImmediate: 'readonly',
  clearInterval: 'readonly',
  clearTimeout: 'readonly',
  console: 'readonly',
  crypto: 'readonly',
  fetch: 'readonly',
  process: 'readonly',
  setImmediate: 'readonly',
  setInterval: 'readonly',
  setTimeout: 'readonly',
  structuredClone: 'readonly',
};

export default [
  // Ignore build artifacts and dependencies
  {
    ignores: ['node_modules/**', 'dist/**', 'build/**', 'coverage/**'],
  },

  // Baseline recommended rules from ESLint
  js.configs.recommended,

  // Strict production rules
  {
    files: ['**/*.{js,mjs,cjs}'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: nodeGlobals,
    },
    rules: {
      // Prevent classic JS footguns
      'no-var': 'error',
      'prefer-const': 'error',
      eqeqeq: ['error', 'always'],
      curly: ['error', 'all'],
      semi: ['error', 'always'],
      'no-eval': 'error',
      'no-implied-eval': 'error',
      'no-new-func': 'error',
      'no-extend-native': 'error',
      'no-shadow': 'warn',

      // Enforce clean error & async handling
      'no-empty': ['error', { allowEmptyCatch: false }],
      'no-throw-literal': 'error',
      'prefer-promise-reject-errors': 'error',
      'require-await': 'warn',
      'no-return-await': 'off',

      // Block leftover debug statements and dead code
      'no-debugger': 'error',
      'no-console': 'warn', // Change to 'off' for CLI entrypoints if needed
      'no-unused-vars': [
        'error',
        {
          argsIgnorePattern: '^_',
          varsIgnorePattern: '^_',
          caughtErrorsIgnorePattern: '^_',
        },
      ],
    },
  },

  // Relax noisy rules inside test files (like clippy.toml for Rust tests)
  {
    files: ['**/*.test.{js,mjs,cjs}', 'tests/**/*.{js,mjs,cjs}'],
    rules: {
      'no-console': 'off',
    },
  },
];
