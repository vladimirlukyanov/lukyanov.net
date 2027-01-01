import type {APIRoute} from 'astro';
import {CONTACT_SLUG, SECTIONS, SINGLE_CATEGORIES, SOCIAL_LINKS} from '~/consts';
import {
    category_text, category_url, contact_text, CATEGORY_PAGES, get_legal_pages, get_posts, legal_slug, locale_url, post_url, section_label, section_text, section_url, t,
    DEFAULT_LOCALE, LOCALE_CODES, LOCALES,
} from '~/i18n';

// llms.txt (https://llmstxt.org): a Markdown index of the site for AI assistants, in English.
// Built from the same data as the pages, so new posts and pages show up on their own.

const url = (path: string) => new URL(path, import.meta.env.SITE).href;
const link = (title: string, href: string, description?: string) =>
    `- [${title}](${href})${description ? `: ${description}` : ''}`;
const section = (title: string, lines: string[]) => lines.length ? [`## ${title}`, '', ...lines].join('\n') : null;

// Sample posts stay out: an assistant would quote them as real. Replace the text and the post is listed.
const PLACEHOLDER = 'This is a placeholder post.';

export const GET: APIRoute = async () => {
    const locale = DEFAULT_LOCALE;
    const ui = t(locale);
    const posts = (await get_posts(locale)).filter((post) => !post.body?.includes(PLACEHOLDER));
    const legal = await get_legal_pages(locale);

    const body = [
        `# ${ui.site_title}`,
        `> ${ui.site_description}`,
        section('Main pages', [
            link('Home', url(locale_url(locale)), ui.site_title_suffix),
            ...SECTIONS.map((name) =>
                link(section_label(locale, name), url(section_url(locale, name)), section_text(locale, name).description)),
            ...CATEGORY_PAGES.map(({section: name, category}) =>
                link(`${section_label(locale, name)}: ${category_text(locale, category).title}`,
                    url(category_url(locale, category)), category_text(locale, category).description)),
            ...SINGLE_CATEGORIES.map((category) =>
                link(category_text(locale, category).title, url(category_url(locale, category)), category_text(locale, category).description)),
            link(ui.contact, url(locale_url(locale, CONTACT_SLUG)), contact_text(locale).description),
        ]),
        section(ui.nav_stories, posts.map((post) => link(post.data.title, url(post_url(post)), post.data.description))),
        section('Other languages', LOCALE_CODES
            .filter((code) => code !== locale)
            .map((code) => link(LOCALES[code].label, url(locale_url(code)), t(code).site_title_suffix))),
        section(ui.social, SOCIAL_LINKS.map((social) => link(social.title, social.url))),
        section('Optional', [
            ...legal.map((page) => link(page.data.title, url(locale_url(locale, legal_slug(page))), page.data.description)),
            link('Sitemap', url('/sitemap-index.xml')),
        ]),
    ].filter(Boolean).join('\n\n') + '\n';

    return new Response(body, {
        headers: {
            'Content-Type': 'text/plain; charset=utf-8',
        },
    });
};
