import {defineCollection} from 'astro:content';
import {glob,file} from 'astro/loaders';
import {z} from 'astro/zod';
const schema=z.object({title:z.string(),description:z.string(),date:z.coerce.date(),draft:z.boolean().default(true)});
const blog=defineCollection({loader:glob({pattern:'**/*.{md,mdx}',base:'./src/content/blog'}),schema});
const caseStudies=defineCollection({loader:glob({pattern:'**/*.{md,mdx}',base:'./src/content/case-studies'}),
  schema:schema.extend({
    category:z.string().default('Case study'),
    image:z.string().optional(),
    website:z.string().url().startsWith('https://').optional(),
    tone:z.enum(['blue','green']).default('blue'),
    workflow:z.object({
      title:z.string(),
      steps:z.array(z.object({title:z.string(),detail:z.string()})).min(2)
    }).optional()
  })
});
const serviceCategory = z.enum(['development','consulting','support','infrastructure']);
const testimonials = defineCollection({
  loader: file('src/content/testimonials.json'),
  schema: z.object({
    quote: z.string().trim().min(1),
    name: z.string().trim().min(1),
    role: z.string().optional(),
    company: z.string().optional(),
    categories: z.array(serviceCategory).min(1),
    approved: z.boolean().default(false),
    order: z.number().int().default(0),
  })
});
const services=defineCollection({
  loader:file('src/content/services.json'),
  schema:z.object({
    kind:z.enum(['category','service']),
    category:serviceCategory,
    slug:z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
    title:z.string(),description:z.string(),overview:z.string(),
    icon:z.enum(['code','layers','support','server']),
    tone:z.enum(['blue','green']),
    order:z.number().int().nonnegative(),
    group:z.string().optional(),steps:z.array(z.string()).default([]),
    benefits:z.array(z.string()).default([]),
    faq:z.array(z.object({question:z.string(),answer:z.string()})).default([]),
  })
});
export const collections={blog,caseStudies,services,testimonials};
