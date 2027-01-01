import { defineCollection } from 'astro:content'
import { glob } from 'astro/loaders'
import { z } from 'astro/zod'

const cases = defineCollection({
  loader: glob({
    base: '../content/cases',
    pattern: '**/*.md',
  }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    skill: z.string(),
    shotType: z.string(),
    aspectRatio: z.string(),
    tags: z.array(z.string()),
    prompt: z.string(),
    breakdown: z.array(z.string()),
    vetoNotes: z.array(z.string()),
    media: z.object({
      status: z.enum(['pending', 'ready']),
      outputKey: z.string().optional(),
      referenceKey: z.string().optional(),
      width: z.number().optional(),
      height: z.number().optional(),
      alt: z.string(),
      palettePreview: z.array(z.string()).optional(),
      referenceLabel: z.string().optional(),
      outputLabel: z.string().optional(),
    }),
    skillExample: z
      .object({
        group: z.string(),
        order: z.number().int().positive(),
        useWhen: z.string(),
        mode: z
          .enum(['full-replica', 'style-only', 'composition-only', 'diff-revision'])
          .optional(),
      })
      .optional(),
    comparison: z
      .object({
        preserveList: z.array(z.string()),
        deltaNotes: z.array(z.string()),
      })
      .optional(),
  }),
})

const skills = defineCollection({
  loader: glob({
    base: '../skills',
    pattern: '*/SKILL.md',
    generateId: ({ entry }) => entry.replace(/\\/g, '/').split('/')[0],
  }),
  schema: z.object({
    name: z.string(),
    description: z.string(),
  }),
})

export const collections = { cases, skills }
