import { FlatConfigComposer } from 'eslint-flat-config-utils';
import { comments } from './configs/comments';
import { ignores } from './configs/ignores';
import { imports } from './configs/imports';
import { javascript } from './configs/javascript';
import { jsdoc } from './configs/jsdoc';
import { jsonc } from './configs/jsonc';
import { node } from './configs/node';
import { regexp } from './configs/regexp';
import { stylistic } from './configs/stylistic';
import { unicorn } from './configs/unicorn';
import { sonarjs } from './configs/sonarjs';
import {
  HAS_NEXTJS,
  HAS_REACT,
  HAS_TAILWINDCSS,
  HAS_TYPESCRIPT,
  isInEditorEnv,
} from './environment';
import { promise } from './configs/promise';
import type { ResolvableFlatConfig } from 'eslint-flat-config-utils';
import type { ConfigOptions } from './options';
import type { Linter } from 'eslint';
import type { RulesConfig } from '@eslint/core';

export const nivalis = async (
  options?: ConfigOptions,
  ...userConfigs: ResolvableFlatConfig[]
): Promise<Array<Linter.Config<RulesConfig>>> => {
  const enableNextJs = options?.nextjs ?? HAS_NEXTJS;
  const enableReact = options?.react ?? HAS_REACT;
  const enableTailwindCss = HAS_TAILWINDCSS && options?.tailwindcss !== false;
  const enableTypescript = HAS_TYPESCRIPT && options?.typescript !== false;

  const inEditor = options?.isInEditor ?? isInEditorEnv();
  const removeImports = options?.unusedImports === true && !inEditor;

  let composer = new FlatConfigComposer(
    ignores(options?.ignores, !enableTypescript),
    imports(enableTypescript),
    javascript(inEditor, removeImports),
    stylistic(),
    jsdoc(),
    jsonc(),
    regexp(),
    node(),
    promise(),
    comments(),
    unicorn(),
    sonarjs(options?.typescript),
  );

  if (enableReact) {
    const mod = await import('./configs/react');

    composer = composer.append(
      ...mod.react(enableNextJs, options?.reactRefresh),
    );
  }

  if (enableNextJs) {
    const mod = await import('./configs/nextjs');

    composer = composer.append(...mod.nextjs());
  }

  if (enableTailwindCss) {
    const mod = await import('./configs/tailwindcss');

    composer = composer.append(...mod.tailwindcss(options?.tailwindcss));
  }

  if (enableTypescript) {
    const mod = await import('./configs/typescript');

    composer = composer.append(
      ...mod.typescript(options?.typescript, removeImports),
    );
  }

  if (options?.prettier !== false) {
    const mod = await import('./configs/prettier');

    composer = composer.append(...mod.prettier(options?.prettier));
  }

  composer = composer.append(...userConfigs);

  return await composer;
};
