import { defineConfig } from 'vite-plus'

export default defineConfig({
  fmt: {
    printWidth: 100,
    singleQuote: true,
    semi: false,
    sortPackageJson: true,
    ignorePatterns: [
      'dist/**',
      'web/dist/**',
      'web/.astro/**',
      'pnpm-lock.yaml',
      'skills/*/references/shared/**',
      'skills/*/references/examples/**',
    ],
  },
  lint: {
    ignorePatterns: ['dist/**', 'web/dist/**', 'web/.astro/**', '**/*.astro'],
    rules: {
      eqeqeq: 'error',
    },
  },
  staged: {
    '{shared,skills,content/cases}/**/*.md': 'node scripts/sync-skills.ts --stage',
    '*.{ts,tsx,js,mjs,cjs,json,jsonc,css,md,yaml,yml}': 'vp check --fix',
  },
})
