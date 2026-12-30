import assert from 'node:assert/strict';
// eslint-disable-next-line node/no-unsupported-features/node-builtins -- Tests use the Node 20+ test runner.
import { test } from 'node:test';
import { ESLint } from 'eslint';
import { nivalis } from '../dist/index.js';

const createLinter = async (options, ...overrides) =>
  new ESLint({
    overrideConfigFile: true,
    overrideConfig: await nivalis(options, ...overrides),
  });

test('JavaScript-only projects skip TS and accept import attributes', async () => {
  const eslint = await createLinter({
    typescript: false,
    ignores: ['**/generated/**'],
  });

  await Promise.all(
    ['app.ts', 'app.tsx', 'app.cts', 'app.mts', 'generated/app.js'].map(
      async file => {
        assert.ok(await eslint.isPathIgnored(file), file);
      },
    ),
  );

  const standard = await createLinter();
  const code =
    "import data from './data.json' with { type: 'json' };\nexport const value = data.value;\n";

  const [defaultResult] = await standard.lintText(code, {
    filePath: 'src/data.js',
  });

  assert.equal(defaultResult.fatalErrorCount, 0);

  const [result] = await eslint.lintText(code, { filePath: 'src/data.js' });

  assert.equal(result.fatalErrorCount, 0);
});

test('ignore callbacks can change defaults without leaking to other instances', async () => {
  const custom = await createLinter({
    ignores: defaults => {
      defaults.splice(defaults.indexOf('**/build'), 1);

      return defaults;
    },
  });
  const standard = await createLinter();

  assert.equal(await custom.isPathIgnored('build/app.js'), false);
  assert.ok(await standard.isPathIgnored('build/app.js'));
  assert.ok(await custom.isPathIgnored('.svelte-kit/app.js'));
});

test('type-aware rules and the project service share the same scope', async () => {
  const eslint = await createLinter({
    typescript: { ignoresTypeAware: ['scripts/**'] },
  });
  const typed = await eslint.calculateConfigForFile('src/index.ts');

  assert.ok(typed.languageOptions.parserOptions.projectService);
  assert.ok(typed.rules['@typescript-eslint/no-floating-promises']);

  await Promise.all(
    ['scripts/tool.ts', 'src/index.js'].map(async file => {
      const config = await eslint.calculateConfigForFile(file);

      assert.ok(!config.languageOptions.parserOptions?.projectService);
      assert.ok(!('@typescript-eslint/no-floating-promises' in config.rules));
    }),
  );

  const [result] = await eslint.lintText('export const value: number = 1;\n', {
    filePath: 'scripts/tool.ts',
  });

  assert.equal(result.fatalErrorCount, 0);
});

test('JSON gets duplicate-key checks without source rules', async () => {
  const eslint = await createLinter();
  const config = await eslint.calculateConfigForFile('data.json');

  assert.ok(!('unicorn/filename-case' in config.rules));
  assert.ok(!('jsdoc/check-types' in config.rules));

  const [result] = await eslint.lintText('{"key":1,"key":2}', {
    filePath: 'data.json',
  });

  assert.ok(
    result.messages.some(message => message.ruleId === 'jsonc/no-dupe-keys'),
  );
});

test('React, Next.js and Prettier compose with Nivalis defaults and user overrides', async () => {
  const eslint = await createLinter(
    { react: true, nextjs: true, typescript: { disableTypeChecking: true } },
    { files: ['src/custom.tsx'], rules: { 'import/no-default-export': 'off' } },
  );
  const config = await eslint.calculateConfigForFile('src/component.tsx');

  assert.ok(config.rules['react-hooks/rules-of-hooks']);
  assert.ok(config.rules['nextjs/no-img-element']);
  assert.ok(config.rules['prettier/prettier']);
  assert.ok(config.rules['import/no-default-export'][0]);
  assert.ok(!('@typescript-eslint/no-floating-promises' in config.rules));

  await Promise.all(
    ['src/custom.tsx', 'app/page.tsx', 'types.d.mts', 'types.d.cts'].map(
      async file => {
        const resolved = await eslint.calculateConfigForFile(file);

        assert.equal(resolved.rules['import/no-default-export'][0], 0);
      },
    ),
  );

  const [result] = await eslint.lintText(
    'export const App = () => <div />;\n',
    {
      filePath: 'src/component.tsx',
    },
  );

  assert.deepEqual(result.messages, []);
});
