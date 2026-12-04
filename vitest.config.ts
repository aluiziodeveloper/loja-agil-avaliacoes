import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    globals: true,
    root: './',
    include: ['src/**/*.spec.ts'],
    passWithNoTests: true,
    // Lista cada teste, aprovado ou não: em aula, ver o nome do teste ensina.
    reporters: ['tree'],
    coverage: {
      provider: 'v8',
      // A cobertura mede o núcleo: o domínio e os casos de uso.
      include: ['src/**/domain/**/*.ts', 'src/**/application/**/*.ts'],
      exclude: ['**/*.spec.ts', '**/__tests__/**'],
      reporter: ['text', 'html'],
      thresholds: {
        lines: 100,
        functions: 100,
        branches: 100,
        statements: 100,
      },
    },
  },
});
