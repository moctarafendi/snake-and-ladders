import js from '@eslint/js';
import globals from 'globals';

export default [
  { ignores: ['dist/'] },
  js.configs.recommended,
  { files: ['tests/**/*.js'], languageOptions: { globals: { ...globals.node } } },
  {
    languageOptions: { globals: { ...globals.browser } },
    rules: { eqeqeq: 'error', 'prefer-const': 'error', 'no-var': 'error' },
  },
];
