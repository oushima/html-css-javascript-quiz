import js from '@eslint/js'
import globals from 'globals'

export default [
  { ignores: ['dist/', 'records/', '.hallmark/'] },
  js.configs.recommended,
  {
    languageOptions: { ecmaVersion: 2026, globals: globals.browser },
    rules: {
      'no-console': 'error',
      'no-eval': 'error',
      'no-var': 'error',
      'prefer-const': 'error',
      eqeqeq: 'error'
    }
  },
  {
    files: ['tests/**/*.js', 'scripts/**/*.js', '*.config.js'],
    languageOptions: { globals: globals.node }
  }
]
