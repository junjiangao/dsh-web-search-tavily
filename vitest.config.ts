import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitest/config'

const stub = (path: string): string => fileURLToPath(new URL(path, import.meta.url))

export default defineConfig({
  resolve: {
    // Array form with exact matches: a string alias is a prefix match, so the
    // bare package key would rewrite `<package>/client` (the specifier dsh
    // 0.2.3-alpha.4 recommends) into `<stub>/client`.
    alias: [
      // The client bundle's runtime imports only exist inside the DSH Web
      // shell's frozen module table; tests resolve them to local stubs with
      // the same surface.
      { find: /^@deepseek-ai\/dsh-client-store$/u, replacement: stub('./tests/stubs/client-store.ts') },
      // The card module imports react at module scope; controller tests never
      // render, so a minimal stub stands in. The runtime entries come first so
      // neither can fall through to the `react` stub.
      { find: /^react\/jsx-runtime$/u, replacement: stub('./tests/stubs/jsx-runtime.ts') },
      { find: /^react\/jsx-dev-runtime$/u, replacement: stub('./tests/stubs/jsx-runtime.ts') },
      { find: /^react$/u, replacement: stub('./tests/stubs/react.ts') },
      // Real published form model and fields; unrelated UI dependencies are
      // stubbed. Both the package root and `/client` name the same module.
      { find: /^@deepseek-ai\/dsh-client-ui-primitives(?:\/client)?$/u, replacement: stub('./tests/stubs/ui-primitives.ts') },
    ],
  },
  test: {
    include: ['tests/**/*.spec.ts'],
    // One worker, sequential files: v8 coverage merges across parallel
    // workers inconsistently, and the per-file 100% gate needs one source of
    // truth for each src file.
    fileParallelism: false,
    coverage: {
      provider: 'v8',
      include: ['src/**/*.ts'],
      // src/types.ts is type-only: it emits no runtime code to cover.
      // client-src/** must be excluded explicitly: vitest 4.x matches
      // coverage patterns with picomatch "contains" semantics, so
      // 'src/**/*.ts' also substring-matches 'client-src/*.ts'
      // ('client-src/client.ts' contains 'src/client.ts') and would drag the
      // per-file 100% gate onto the under-tested card UI.
      exclude: ['src/types.ts', 'client-src/**'],
      reporter: ['text', 'text-summary'],
      thresholds: {
        perFile: true,
        lines: 100,
        statements: 100,
        functions: 100,
        branches: 100,
      },
    },
  },
})
