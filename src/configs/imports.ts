import eslintPluginImportX from 'eslint-plugin-import-x';
import { defineConfig } from 'eslint/config';
import { GLOB_DTS, GLOB_MARKDOWN, GLOB_SRC, GLOB_SRC_EXT } from '../globs';
import type { ESLint, Linter } from 'eslint';

export const imports = (withTypescript: boolean): Linter.Config[] => {
  const importsConfig: Linter.Config[] = defineConfig([
    {
      files: [GLOB_SRC],
      name: 'nivalis/import/recommended',
      plugins: { import: eslintPluginImportX as unknown as ESLint.Plugin },
      rules: {
        // Analysis/correctness
        'import/no-unresolved': 'error',
        'import/named': 'error',
        'import/namespace': 'error',
        'import/default': 'error',
        'import/export': 'error',

        // Red flags (thus, warnings)
        'import/no-named-as-default': 'warn',
        'import/no-named-as-default-member': 'warn',
        'import/no-duplicates': 'warn',
      },
    },
  ]);

  if (withTypescript) {
    const settings = eslintPluginImportX.flatConfigs.typescript.settings;

    importsConfig.push({
      files: [GLOB_SRC],
      name: 'nivalis/import/settings',
      settings: {
        ...settings,
        // Use the bundled Node resolver without requiring a separate TS resolver.
        'import-x/resolver': {
          node: { extensions: settings?.['import-x/extensions'] },
        },
      },
    });
  } else {
    importsConfig.push({
      name: 'nivalis/import/javascript',
      files: [GLOB_SRC],
      ignores: ['eslint.config.js'],
      rules: { 'import/no-dynamic-require': 'warn' },
    });
  }

  importsConfig.push(
    {
      files: [GLOB_SRC],
      name: 'nivalis/import/rules',
      rules: {
        // https://typescript-eslint.io/troubleshooting/typed-linting/performance#eslint-plugin-import
        'import/named': 'off',
        'import/namespace': 'off',
        'import/default': 'off',
        'import/no-named-as-default-member': 'off',
        'import/no-unresolved': 'off',

        // Rules not supporting eslint flat config
        'import/no-deprecated': 'off',
        'import/no-named-as-default': 'off',

        'import/consistent-type-specifier-style': ['error', 'prefer-top-level'],
        'import/export': 'error',
        'import/first': 'error',
        'import/no-anonymous-default-export': [
          'error',
          {
            allowAnonymousClass: false,
            allowAnonymousFunction: false,
            allowArray: false,
            allowArrowFunction: false,
            allowLiteral: false,
            allowObject: false,
          },
        ],
        'import/no-default-export': 'error',
        'import/no-duplicates': 'error',
        'import/no-empty-named-blocks': 'error',
        'import/no-import-module-exports': ['error', { exceptions: [] }],
        'import/no-mutable-exports': 'error',
        'import/no-named-default': 'error',
        'import/no-self-import': 'error',
        'import/no-webpack-loader-syntax': 'error',
        'import/order': [
          'error',
          {
            groups: [
              'builtin',
              'external',
              'internal',
              'parent',
              'sibling',
              'index',
              'object',
              'type',
            ],
            pathGroups: [{ group: 'internal', pattern: '{{@,~}/,#}**' }],
            pathGroupsExcludedImportTypes: ['type'],
            warnOnUnassignedImports: true,
          },
        ],
      },
    },
    {
      name: 'nivalis/import/disable',
      files: [
        `**/*config*.${GLOB_SRC_EXT}`,
        `**/views/${GLOB_SRC}`,
        `**/pages/${GLOB_SRC}`,
        `**/app/${GLOB_SRC}`,
        '**/{index,vite,esbuild,rollup,webpack,rspack}.ts',
        GLOB_DTS,
        `${GLOB_MARKDOWN}/**`,
      ],
      rules: {
        'import/no-default-export': 'off',
      },
    },
  );

  return importsConfig;
};
