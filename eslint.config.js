import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  // Build output, deploy output and local capture/scratch folders (see .gitignore).
  globalIgnores([
    'dist', '.vercel', '.agents', '.claude', '.gstack', '.hero-tmp', 'public',
    'assets', 'assetss', 'dev', 'studio', 'gym assets', 'page 2 assets',
    'pullup assets', 'recovered-hero-videos',
  ]),
  {
    files: ['**/*.{js,jsx}'],
    extends: [
      js.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      globals: globals.browser,
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    rules: {
      // Data builders and small helpers live beside the components that use them.
      'react-refresh/only-export-components': ['error', { allowConstantExport: true, allowExportNames: ['faqSchema', 'articleSchema', 'ROUTES', 'SITE_URL', 'render', 'AppShell'] }],
    },
  },
  {
    // Node-side files: build config and build/asset scripts.
    files: ['*.config.js', 'scripts/**/*.{js,mjs}', 'api/**/*.js'],
    languageOptions: { globals: globals.node },
  },
])
