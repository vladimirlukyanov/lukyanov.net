// Place any global data in this file.
// Text that changes with the language lives in src/i18n.

// `icon` picks the SVG drawn in the footer (see components/footer)
export const SOCIAL_LINKS = [
    {title: 'GitHub', url: 'https://github.com/vladimirlukyanov', icon: 'github'},
    {title: 'Instagram', url: 'https://www.instagram.com/lukyanov.vladimir/', icon: 'instagram'},
] as const;

// Shown as a "Contact" link in the footer when set, e.g. 'hello@example.com'
export const CONTACT_EMAIL = '';

// Topic pages in the main menu, in menu order. Their text lives in src/i18n (SECTION_TEXT).
// A post is listed on a page when its frontmatter has the page in `topics`.
export const SECTIONS = ['work', 'meet', 'books'] as const;
export type Section = typeof SECTIONS[number];

// "About me" on the homepage, hidden for now. true brings back the section
// and the "work with me" line in the intro that links to it.
export const SHOW_ABOUT: boolean = false;
