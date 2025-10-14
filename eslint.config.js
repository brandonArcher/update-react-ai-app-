import { defineConfig, globalIgnores } from 'eslint/config'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import simpleImportSort from 'eslint-plugin-simple-import-sort'
import tseslint from 'typescript-eslint'

export default defineConfig([
  globalIgnores(['dist']),
  tseslint.configs.strict,
  tseslint.configs.stylistic,
  reactHooks.configs['recommended-latest'],
  reactRefresh.configs.vite,
  {
    plugins: {
      'simple-import-sort': simpleImportSort
    },
    rules: {
      'semi': ['error', 'never'],
      'quotes': ['error', 'single'],
      'jsx-quotes': ['error', 'prefer-single'],
      'comma-dangle': ['error', 'never'],
      'eqeqeq': ['error', 'always'],
      'simple-import-sort/imports': 'error',
      '@typescript-eslint/consistent-type-definitions': 'off'
    }
  }
])
