import globals from 'globals';
import tseslint from 'typescript-eslint';
import pluginReact from 'eslint-plugin-react';
import pluginReactHooks from 'eslint-plugin-react-hooks';
import pluginReactRefresh from 'eslint-plugin-react-refresh';
import pluginPrettier from 'eslint-plugin-prettier';
import configPrettier from 'eslint-config-prettier';

// Pull out typescript() function
const { configs: tsConfigs, parser, plugin: tsPlugin, typescript } = tseslint;

export default tseslint.config(
  // Global ignores
  {
    ignores: ['dist/**', '.eslintrc.cjs', 'vite.config.ts'],
  },

  // TypeScript support with explicit config file
  typescript({
    tsconfigPath: './tsconfig.eslint.json',
  }),

  // Language and globals
  {
    languageOptions: {
      parser,
      globals: {
        ...globals.browser,
      },
    },
  },

  // Base TypeScript rules
  ...tsConfigs.recommended,

  // React + JSX
  {
    files: ['**/*.{ts,tsx}'],
    plugins: {
      react: pluginReact,
      'react-hooks': pluginReactHooks,
      'react-refresh': pluginReactRefresh,
    },
    rules: {
      ...pluginReact.configs.recommended.rules,
      ...pluginReact.configs['jsx-runtime'].rules,
      ...pluginReactHooks.configs.recommended.rules,
      'react-refresh/only-export-components': 'warn',
      'react/prop-types': 'off',
    },
    settings: {
      react: {
        version: '18.2',
      },
    },
  },

  // Prettier rules
  {
    files: ['**/*.{ts,tsx}'],
    plugins: {
      prettier: pluginPrettier,
    },
    rules: {
      ...configPrettier.rules,
      'prettier/prettier': 'warn',
    },
  },

  // Custom rule overrides
  {
    rules: {
      '@typescript-eslint/no-unused-vars': 'warn',
    },
  }
);
