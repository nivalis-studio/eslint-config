import { GLOB_EXCLUDE, GLOB_TS, GLOB_TSX } from '../globs';
import type { IgnoreOptions } from '../options';
import type { Linter } from 'eslint';

export const ignores = (
  userIgnores: IgnoreOptions = [],
  ignoreTypeScript = false,
): Linter.Config[] => {
  const defaults = [...GLOB_EXCLUDE];

  if (ignoreTypeScript) {
    defaults.push(GLOB_TS, GLOB_TSX);
  }

  return [
    {
      name: 'nivalis/ignores',
      ignores:
        typeof userIgnores === 'function'
          ? userIgnores(defaults)
          : [...defaults, ...userIgnores],
    },
  ];
};
