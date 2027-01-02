import {z} from 'astro/zod';
import {defineCollection} from 'astro:content';
import {glob} from 'astro/loaders';
import {ALL_SECTIONS, CATEGORIES} from './consts';

const blog = defineCollection({
    loader: glob({base: './src/content/blog', pattern: '**/*.mdx'}),
    schema: ({image}) => z.object({
        title: z.string(),
        description: z.string(),
        // Also the post's page in the menu, when it has one (SECTION_CATEGORIES in consts.ts)
        category: z.enum(CATEGORIES),
        // The pages that list the post: /work/, /meet-vladimir/, /books/
        topics: z.array(z.enum(ALL_SECTIONS)).default([]),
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

// Privacy Policy and Terms of Use: legal/<slug>/<locale>.mdx, every page in every language
const legal = defineCollection({
    loader: glob({base: './src/content/legal', pattern: '**/*.mdx'}),
    schema: z.object({
        title: z.string(),
        description: z.string(),
        updated_date: z.date(),
    }),
});

// The full text of a page under a topic page, when it has one: pages/<category>/<locale>.mdx.
// Without it the page shows the short introduction from src/i18n (CATEGORY_TEXT).
const pages = defineCollection({
    loader: glob({base: './src/content/pages', pattern: '**/*.mdx'}),
    schema: z.object({
        published_date: z.date(),
        updated_date: z.date().optional(),
    }),
});

export const collections = {blog, legal, pages};
