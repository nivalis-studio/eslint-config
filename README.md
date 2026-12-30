# @nivalis/eslint-config

Use ESLint 10 or ESLint 9.38+ in the 9.x line. The config detects installed
TypeScript, React, Next.js and Tailwind CSS packages. Prettier is on by default.

```js
import { nivalis } from '@nivalis/eslint-config';

export default nivalis({
  ignores: ['**/generated/**'],
  typescript: { ignoresTypeAware: ['scripts/**'] },
});
```

An `ignores` array adds patterns to the defaults. To remove a default, pass a
function such as `ignores: defaults => defaults.filter(glob => glob !== '**/build')`.

Set `typescript: false` to skip TypeScript files. Use
`typescript: { disableTypeChecking: true }` to keep syntax checks without a
TypeScript project. `ignoresTypeAware` limits that exemption to matching files
and replaces the default exclusions for Markdown, MDX and Astro code blocks.

Pass additional flat configs after the options object to override rules.


## Optional checks

```js
import { nivalis } from '@nivalis/eslint-config';

export default nivalis(
  {
    reactRefresh: true,
    unusedImports: true,
    typescript: { erasableOnly: true },
  },
  {
    files: ['scripts/**/*.js'],
    extends: [{ rules: { 'no-console': 'off' } }],
  },
);
```

- React projects use the recommended React Hooks v7 checks in JS, JSX, TS and
  TSX. These include compiler diagnostics. The legacy `react-compiler` plugin
  remains available for overrides. On ESLint 10, Nivalis uses `@eslint/compat`
  for React and JSX accessibility rules. Their packages still declare ESLint 9
  as their highest supported peer.
- `reactRefresh` checks component exports in JSX and TSX when React is enabled.
  It recognizes Next.js route exports, Vite constants and React Router or Remix
  route functions.
- `unusedImports` lets `eslint --fix` remove unused imports. Use explicit
  side-effect imports such as `import './setup.js'` for initialization.
  In editors, Nivalis reports unused variables without deleting imports and
  disables `prefer-const`. Set `isInEditor` to override automatic detection.
  CI and Git hooks use command-line behavior by default.
- `typescript.erasableOnly` reports TypeScript syntax that requires code
  generation, including enums and parameter properties. Declaration files are exempt.

Additional configs may include native `extends`, arrays or promises. They run
after Nivalis defaults in the order supplied.

## Local development

With Mise activated, run `mise trust` and `mise install` to use the Node,
pnpm and actionlint versions pinned in this repo. Then run
`pnpm install --frozen-lockfile` to install dependencies and Git hooks.

Before each commit, Lefthook runs the TypeScript check and applies ESLint
fixes to staged files. Commit messages follow Conventional Commits.

Run `pnpm test` to build and test the package. Run `pnpm ts`, `pnpm lint`
and `actionlint` for the remaining CI checks.
