import eslintPluginUnicorn from 'eslint-plugin-unicorn';
import { defineConfig } from 'eslint/config';
import { GLOB_SRC } from '../globs';
import type { Linter } from 'eslint';

export const unicorn = (): Linter.Config[] => {
  return defineConfig([
    {
      ...eslintPluginUnicorn.configs.recommended,
      files: [GLOB_SRC],
      name: 'nivalis/unicorn/recommended',
    },
    {
      files: [GLOB_SRC],
      name: 'nivalis/unicorn/rules',
      rules: {
        'unicorn/filename-case': [
          'warn',
          {
            cases: { kebabCase: true, pascalCase: true },
            ignore: [/^[A-Z]+\..*$/],
          },
        ],
        'unicorn/prefer-global-this': 'off',
        'unicorn/prefer-string-raw': 'off',
        'unicorn/prevent-abbreviations': 'off',
        'unicorn/no-array-callback-reference': 'warn',
        'unicorn/no-null': 'off',
        'unicorn/no-array-reduce': 'off',
        'unicorn/no-abusive-eslint-disable': 'off',
        'unicorn/prefer-ternary': 'off',
        'unicorn/string-content': [
          'error',
          {
            patterns: {
              '(?!(?=.*(0.0.0.0|127.0.0.1|localhost|www.w3.org)))^http:': {
                message: 'Please use `https` for better security.`.',
                suggest: 'https:',
              },
            },
          },
        ],
      },
    },
  ]);
};
