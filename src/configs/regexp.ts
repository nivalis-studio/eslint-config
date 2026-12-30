import { configs } from 'eslint-plugin-regexp';
import { defineConfig } from 'eslint/config';
import { GLOB_SRC } from '../globs';
import type { Linter } from 'eslint';

export const regexp = (): Linter.Config[] => {
  return defineConfig([
    {
      ...configs['flat/recommended'],
      files: [GLOB_SRC],
      name: 'nivalis/regexp/setup',
    },
    {
      files: [GLOB_SRC],
      name: 'nivalis/regexp/rules',
      rules: {
        'regexp/letter-case': [
          'error',
          {
            caseInsensitive: 'lowercase',
            unicodeEscape: 'uppercase',
          },
        ],
      },
    },
  ]);
};
