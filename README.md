# @nivalis/eslint-config

Use ESLint 9.38 or later in the 9.x line. The config detects installed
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
