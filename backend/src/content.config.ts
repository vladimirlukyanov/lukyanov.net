import {z} from 'astro/zod';
import {defineCollection} from 'astro:content';
import {glob} from 'astro/loaders';
import {SECTIONS} from './consts';

const blog = defineCollection({
    loader: glob({base: './src/content/blog', pattern: '**/*.mdx'}),
    schema: ({image}) => z.object({
        title: z.string(),
        description: z.string(),
        category: z.string(),
        // The pages that list the post: /work/, /meet-vladimir/, /books/
        topics: z.array(z.enum(SECTIONS)).default([]),
        featured: z.boolean().optional().default(false),
        image: z
            .object({
                url: image(),
                alt: z.string(),
            })
            .optional(),
        published_date: z.date(),
        updated_date: z.date().optional(),
    }),
});

export const collections = {blog};
