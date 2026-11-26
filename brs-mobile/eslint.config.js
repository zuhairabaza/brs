const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');

module.exports = defineConfig([
  expoConfig,
  { ignores: ['dist/*'] },
  {
    rules: {
      // Too aggressive for a non-compiler project; flags idiomatic async-fetch effects.
      'react-hooks/set-state-in-effect': 'off',
    },
  },
]);
