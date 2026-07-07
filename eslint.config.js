// ESLint flat config: Expo's recommended rules with Prettier compatibility.
const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');
const eslintConfigPrettier = require('eslint-config-prettier');

module.exports = defineConfig([
  expoConfig,
  eslintConfigPrettier,
  {
    rules: {
      // TypeScript resolves the "@/*" path alias and is the source of truth for
      // module resolution (verified by `npm run typecheck`). Leaving this rule
      // on would only flag aliased imports as false positives.
      'import/no-unresolved': 'off',
    },
  },
  {
    // The src/components/ui kit is generated and maintained by the gluestack-ui
    // CLI, so it is not linted as project source.
    ignores: ['dist/*', '.expo/*', 'node_modules/*', 'src/components/ui/**'],
  },
]);
