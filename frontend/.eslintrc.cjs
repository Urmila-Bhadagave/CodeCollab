// FILE: frontend/.eslintrc.cjs
module.exports = {
  root: true,
  env: { 
    browser: true, 
    es2020: true,
    node: true 
  },
  extends: [
    'eslint:recommended',
    'plugin:react/recommended',
    'plugin:react/jsx-runtime',
    'plugin:react-hooks/recommended',
  ],
  ignorePatterns: ['dist', '.eslintrc.cjs', 'node_modules'],
  parserOptions: { 
    ecmaVersion: 'latest', 
    sourceType: 'module',
    ecmaFeatures: {
      jsx: true
    }
  },
  settings: { 
    react: { 
      version: '18.2' 
    } 
  },
  plugins: ['react-refresh'],
  rules: {
    // Allow context files to export hooks and providers together
    'react-refresh/only-export-components': [
      'warn',
      { 
        allowConstantExport: true,
        // Allow these exports from context files
        allowExportNames: ['ToastProvider', 'useToast']
      },
    ],
    // Allow unused variables that start with underscore
    'no-unused-vars': ['warn', { 
      argsIgnorePattern: '^_',
      varsIgnorePattern: '^_',
      ignoreRestSiblings: true
    }],
    // Turn off prop-types if not using
    'react/prop-types': 'off',
    // React hooks rules
    'react-hooks/rules-of-hooks': 'error',
    'react-hooks/exhaustive-deps': 'warn',
    // Allow console statements in development
    'no-console': process.env.NODE_ENV === 'production' ? 'warn' : 'off',
    // Allow debugger in development
    'no-debugger': process.env.NODE_ENV === 'production' ? 'warn' : 'off',
  },
};