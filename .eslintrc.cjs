module.exports = {
  root: true,
  env: { node: true, browser: true },
  parserOptions: { ecmaVersion: 2022, sourceType: 'module' },
  extends: ['plugin:vue/vue3-recommended', 'eslint:recommended'],
  rules: { 'vue/multi-word-component-names': 'off' }
};
