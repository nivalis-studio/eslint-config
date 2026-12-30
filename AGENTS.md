# AGENTS.md

- `src/index.ts` exports `nivalis` and the glob constants. Keep changes compatible with the ESLint 9 and 10 peer range in `package.json`.
- Edit rules in `src/configs/` and compose them in `src/factory.ts`. Keep user configs last so consumers can override the defaults. Document changes to public options and defaults in `README.md`.
- Cover behavior changes in `test/factory.test.mjs` using real ESLint instances. Run `pnpm test` after source edits. It rebuilds `dist/` before the tests import it, while `pnpm lint` loads the factory directly from source.
- Use Mise for the pinned tools and `pnpm install --frozen-lockfile` for setup. Run `pnpm ts`, `pnpm lint` and `actionlint` for the remaining CI checks.
- Pin development tools in the `pnpm-workspace.yaml` catalog. Keep runtime dependencies in `package.json` with explicit versions.
