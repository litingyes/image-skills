import { defineConfig } from 'cf/config'

export default defineConfig({
  accountId: '60ba84d5641a4a670b302d77a8b4f832',
  worker: {
    name: 'image-skills',
    compatibilityDate: '2026-12-31',
    domains: ['image-skills.litingyes.dev'],
    workersDev: true,
    assets: {
      notFoundHandling: '404-page',
    },
  },
})
