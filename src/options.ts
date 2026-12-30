import type { VendoredPrettierOptions } from './prettier-types';

export type IgnoreOptions = string[] | ((defaults: string[]) => string[]);

export type TSConfigOptions =
  | false
  | null
  | undefined
  | {
      erasableOnly?: boolean;
      disableTypeChecking?: boolean;
      /** Lint these files without requiring a TypeScript project. */
      ignoresTypeAware?: string[];
    };

export type PrettierOptions =
  | false
  | null
  | undefined
  | VendoredPrettierOptions;

export type TailwindOptions =
  | false
  | null
  | undefined
  | {
      /**
       * @default 'tailwind.config.ts'
       */
      configPath?: string;
      /**
       * @default 'src/styles/globals.css'
       */
      cssGlobalPath?: string;
    };

export type ConfigOptions =
  | {
      nextjs?: boolean | null;
      isInEditor?: boolean;
      unusedImports?: boolean;
      reactRefresh?: boolean;
      react?: boolean | null;
      typescript?: TSConfigOptions;
      tailwindcss?: TailwindOptions;
      ignores?: IgnoreOptions;
      prettier?: PrettierOptions;
    }
  | undefined;
