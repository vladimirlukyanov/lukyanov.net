// Place any global data in this file.
// Text that changes with the language lives in src/i18n.

// `icon` picks the SVG drawn in the footer (see components/footer)
export const SOCIAL_LINKS = [
    {title: 'GitHub', url: 'https://github.com/vladimirlukyanov', icon: 'github'},
    {title: 'Instagram', url: 'https://www.instagram.com/lukyanov.vladimir/', icon: 'instagram'},
] as const;

// First on the Contact page, also on the legal pages
export const CONTACT_EMAIL = 'vladimir@lukyanov.net';

// Where Vladimir is now: the country marked on the Contact page map, as an ISO code ('TR', 'DE', 'PT').
// The name comes out in each language on its own. Only the country, no city.
export const CURRENT_COUNTRY = 'TR';

// Who offers the paid work, for the legal notice on the Contact page. Turkey (regulation under Law 5651, Art. 5)
// and Germany (§ 5 DDG) ask for these. Until all three are filled in, the notice shows only in the local
// preview, with the gaps marked, and never in a build.
export const BUSINESS: {address: readonly string[]; tax_id: string; phone: string} = {
    // Street and number, then postcode and city. The country is added in the page's language.
    address: [],
    tax_id: '',
    // With the country code: '+90 …'
    phone: '',
};

// Topic pages in the main menu, in menu order. Their text lives in src/i18n (SECTION_TEXT).
// A post is listed on a page when its frontmatter has the page in `topics`.
export const ALL_SECTIONS = ['work', 'meet', 'books'] as const;
export type Section = typeof ALL_SECTIONS[number];

// Topic pages switched off for now: no page, no menu item, and posts that belong only to them are hidden too.
// Empty the list to bring them back.
const HIDDEN_SECTIONS: readonly Section[] = ['books'];
export const SECTIONS = ALL_SECTIONS.filter((section) => !HIDDEN_SECTIONS.includes(section));

// Every post has one category (`category` in its frontmatter), with the same key in every language.
// The names are in src/i18n (CATEGORY_LABELS).
export const CATEGORIES = [
    'development', 'infrastructure', 'open-source', 'career', 'personal', 'books',
    'freelancing', 'how-i-work', 'technology', 'things-i-love',
] as const;
export type Category = typeof CATEGORIES[number];

// Categories with a page of their own under a topic page, e.g. /meet-vladimir/freelancing/, in menu order.
// They are the links in that topic's dropdown, and their posts are listed on the topic page too.
// The key is also the URL. Each one needs a text in src/i18n (CATEGORY_TEXT).
export const SECTION_CATEGORIES = {
    work: [],
    meet: ['freelancing', 'how-i-work', 'technology', 'things-i-love'],
    books: [],
} as const satisfies Record<Section, readonly Category[]>;

// Categories with a page outside the topic pages and their menus, e.g. /open-source/
export const SINGLE_CATEGORIES = ['open-source'] as const satisfies readonly Category[];
export type PageCategory = typeof SECTION_CATEGORIES[Section][number] | typeof SINGLE_CATEGORIES[number];

// Legal pages, linked in the footer. Their text lives in src/content/legal/<slug>.
export const LEGAL_SLUGS = ['privacy-policy', 'terms-of-use'] as const;
export type LegalSlug = typeof LEGAL_SLUGS[number];

export const CONTACT_SLUG = 'contact';

// "About me" on the homepage, hidden for now. true brings back the section.
export const SHOW_ABOUT: boolean = false;
