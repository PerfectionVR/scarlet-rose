// ESLint flat config (ESLint 9).
//
// Recommended profiles, in order:
//   1. @eslint/js            -> js.configs.recommended
//   2. eslint-config-next    -> core-web-vitals (Next.js, React, React Hooks, jsx-a11y, import)
//   3. eslint-config-next    -> typescript (typescript-eslint recommended)
import js from '@eslint/js'
import nextVitals from 'eslint-config-next/core-web-vitals'
import nextTs from 'eslint-config-next/typescript'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  globalIgnores([
    '.next/**',
    'out/**',
    'build/**',
    'node_modules/**',
    'next-env.d.ts',
    'src/payload-types.ts',
    'src/app/(payload)/admin/importMap.js',
  ]),

  js.configs.recommended,
  ...nextVitals,
  ...nextTs,

  {
    rules: {
      '@typescript-eslint/consistent-type-imports': ['error', { prefer: 'type-imports' }],
      '@typescript-eslint/no-unused-vars': [
        'error',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
      ],
      'no-console': ['warn', { allow: ['warn', 'error'] }],
    },
  },
])
