import antfu from '@antfu/eslint-config'

export default antfu({
  formatters: true,
  react: true,
}, {
  files: ['**/index.{ts,tsx,js,jsx}'],
  rules: {
    'react-refresh/only-export-components': 'off',
  },
})
