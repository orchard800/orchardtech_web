import {defineCollection} from 'astro:content';
import {glob} from 'astro/loaders';
import {z} from 'astro/zod';
const schema=z.object({title:z.string(),description:z.string(),date:z.coerce.date(),draft:z.boolean().default(true)});
const blog=defineCollection({loader:glob({pattern:'**/*.{md,mdx}',base:'./src/content/blog'}),schema});
const caseStudies=defineCollection({loader:glob({pattern:'**/*.{md,mdx}',base:'./src/content/case-studies'}),schema});
export const collections={blog,caseStudies};
