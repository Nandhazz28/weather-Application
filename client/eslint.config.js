import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  globalIgnores(['dist']),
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
      // These two ship as errors in eslint-plugin-react-hooks' "recommended"
      // config as of v6+, aimed at React Compiler compatibility. They flag
      // standard, correct patterns used throughout this app — fetching data
      // in an effect when a dependency changes (WeatherContext, useFavorites,
      // useSearchHistory, SearchBar, AuthContext) and memoizing one-time
      // randomized decorative positions (Clouds/Fog/Night backgrounds).
      // Neither is a bug; disabled rather than distorting working code to
      // satisfy a compiler-targeted lint rule this app doesn't opt into.
      "react-hooks/set-state-in-effect": "off",
      "react-hooks/purity": "off",
    },
  },
  {
    // Every context file intentionally exports both the context object and
    // its Provider component — the standard React context pattern — which
    // trips react-refresh's "only export components" check. Scoped to
    // context/ only so the rule still applies everywhere else.
    files: ["**/context/*.jsx"],
    rules: {
      "react-refresh/only-export-components": "off",
    },
  },
])
