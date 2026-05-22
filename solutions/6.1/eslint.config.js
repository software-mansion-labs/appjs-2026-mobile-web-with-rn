// https://docs.expo.dev/guides/using-eslint/
const {defineConfig} = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');
const localRnStyle = require('./eslint-plugins/no-display-flex-without-direction');

module.exports = defineConfig([
  expoConfig,
  {
    plugins: {
      'local-rn-style': localRnStyle,
    },
    rules: {
      'local-rn-style/no-display-flex-without-direction': 'warn',
    },
  },
  {
    ignores: ['dist/*', 'solutions/*', 'eslint-plugins/**/*.test.js'],
  },
]);
