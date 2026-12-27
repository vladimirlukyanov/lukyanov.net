// Languages of the site.
//
// - English is the default and lives at the root: /, /some-post/
// - Every other language has its own prefix: /de/, /de/some-post/
// - A post is translated by adding a file next to it: blog/<slug>/en.mdx, de.mdx, ru.mdx
//
// To add a language: add it to LOCALES (./locales.ts) and to UI below.
import {getCollection, type CollectionEntry} from 'astro:content';
import {SHOW_ABOUT} from '~/consts';
import {LOCALES, DEFAULT_LOCALE, LOCALE_CODES, type Locale} from './locales';

export {LOCALES, DEFAULT_LOCALE, LOCALE_CODES, type Locale};

const UI = {
    en: {
        site_title: 'Vladimir Lukyanov',
        site_title_suffix: 'Notes on software, infrastructure and ideas',
        site_description: 'Personal website of Vladimir Lukyanov: notes on software, infrastructure, open source and the books and ideas behind them.',
        site_keywords: 'Vladimir Lukyanov, software engineer, blog, software development, infrastructure, open source, SCSSLEON',
        tagline: 'Notes',
        home: 'home',
        nav_main: 'Main',
        nav_stories: 'Stories',
        nav_work: 'Work',
        nav_meet: 'Meet Vladimir',
        nav_books: 'Books',
        menu: 'Menu',
        all_stories: 'All stories',
        latest: 'Latest',
        search: 'Search',
        search_placeholder: 'Search stories…',
        search_no_results: 'No stories found.',
        search_hint: 'Press / to search',
        close: 'Close',
        language: 'Language',
        theme_toggle: 'Switch between light and dark theme',
        featured: 'Featured',
        featured_story: 'Featured story',
        read_story: 'Read the story',
        latest_stories: 'Latest stories',
        updated: 'Updated',
        about_label: 'About me',
        about_title: 'Hi, I’m Vladimir.',
        about_lead: 'I’m a software engineer with more than a decade of experience building systems that are fast, scalable and easy to maintain, from full-stack applications to cloud infrastructure.',
        about_text: 'I maintain open-source projects such as SCSSLEON, mentor developers, and write about what I learn along the way. When I’m offline, I’m probably trying a new programming language, hiking, or reading an obscure sci-fi novel.',
        portrait_alt: 'Vladimir Lukyanov',
        nav_footer: 'Footer',
        social: 'Elsewhere',
        sitemap: 'Sitemap',
        contact: 'Contact',
        new_tab: 'opens in a new tab',
    },
    de: {
        site_title: 'Vladimir Lukyanov',
        site_title_suffix: 'Notizen über Software, Infrastruktur und Ideen',
        site_description: 'Persönliche Website von Vladimir Lukyanov: Notizen über Software, Infrastruktur, Open Source und die Bücher und Ideen dahinter.',
        site_keywords: 'Vladimir Lukyanov, Softwareentwickler, Blog, Softwareentwicklung, Infrastruktur, Open Source, SCSSLEON',
        tagline: 'Notizen',
        home: 'Startseite',
        nav_main: 'Hauptmenü',
        nav_stories: 'Beiträge',
        nav_work: 'Arbeit',
        nav_meet: 'Vladimir kennenlernen',
        nav_books: 'Bücher',
        menu: 'Menü',
        all_stories: 'Alle Beiträge',
        latest: 'Neu',
        search: 'Suche',
        search_placeholder: 'Beiträge durchsuchen…',
        search_no_results: 'Keine Beiträge gefunden.',
        search_hint: 'Drücke / zum Suchen',
        close: 'Schließen',
        language: 'Sprache',
        theme_toggle: 'Zwischen hellem und dunklem Design wechseln',
        featured: 'Empfohlen',
        featured_story: 'Empfohlener Beitrag',
        read_story: 'Weiterlesen',
        latest_stories: 'Neueste Beiträge',
        updated: 'Aktualisiert',
        about_label: 'Über mich',
        about_title: 'Hallo, ich bin Vladimir.',
        about_lead: 'Ich bin Softwareentwickler mit mehr als zehn Jahren Erfahrung und baue Systeme, die schnell, skalierbar und gut wartbar sind – von Full-Stack-Anwendungen bis zur Cloud-Infrastruktur.',
        about_text: 'Ich pflege Open-Source-Projekte wie SCSSLEON, begleite andere Entwickler als Mentor und schreibe über das, was ich dabei lerne. Offline probiere ich meist eine neue Programmiersprache aus, gehe wandern oder lese einen obskuren Science-Fiction-Roman.',
        portrait_alt: 'Vladimir Lukyanov',
        nav_footer: 'Fußzeile',
        social: 'Anderswo',
        sitemap: 'Sitemap',
        contact: 'Kontakt',
        new_tab: 'öffnet in einem neuen Tab',
    },
    ru: {
        site_title: 'Владимир Лукьянов',
        site_title_suffix: 'Заметки о программировании, инфраструктуре и идеях',
        site_description: 'Личный сайт Владимира Лукьянова: заметки о программировании, инфраструктуре, open source, а также о книгах и идеях, которые за этим стоят.',
        site_keywords: 'Владимир Лукьянов, программист, блог, разработка программного обеспечения, инфраструктура, open source, SCSSLEON',
        tagline: 'Заметки',
        home: 'главная',
        nav_main: 'Главное меню',
        nav_stories: 'Статьи',
        nav_work: 'Работа',
        nav_meet: 'Знакомство',
        nav_books: 'Книги',
        menu: 'Меню',
        all_stories: 'Все статьи',
        latest: 'Новое',
        search: 'Поиск',
        search_placeholder: 'Искать статьи…',
        search_no_results: 'Статьи не найдены.',
        search_hint: 'Нажмите / для поиска',
        close: 'Закрыть',
        language: 'Язык',
        theme_toggle: 'Переключить светлую и тёмную тему',
        featured: 'Главное',
        featured_story: 'Главная статья',
        read_story: 'Читать',
        latest_stories: 'Новые статьи',
        updated: 'Обновлено',
        about_label: 'Обо мне',
        about_title: 'Привет, я Владимир.',
        about_lead: 'Я инженер-программист с более чем десятилетним опытом: создаю быстрые, масштабируемые и удобные в поддержке системы — от full-stack-приложений до облачной инфраструктуры.',
        about_text: 'Я поддерживаю open-source-проекты, например SCSSLEON, помогаю разработчикам как ментор и пишу о том, чему учусь по ходу. Вне работы я, скорее всего, пробую новый язык программирования, хожу в походы или читаю малоизвестный научно-фантастический роман.',
        portrait_alt: 'Владимир Лукьянов',
        nav_footer: 'Подвал сайта',
        social: 'Я в сети',
        sitemap: 'Карта сайта',
        contact: 'Связаться',
        new_tab: 'откроется в новой вкладке',
    },
} satisfies Record<Locale, Record<string, string>>;

export type UIStrings = typeof UI[typeof DEFAULT_LOCALE];

/** UI strings for a locale. */
export const t = (locale: Locale): UIStrings => UI[locale];

export const is_locale = (value: unknown): value is Locale =>
    typeof value === 'string' && value in LOCALES;

/** Page URL in a locale, always with a trailing slash: ('de', 'post') → /de/post/ */
export const locale_url = (locale: Locale, path = ''): string => {
    const parts = [locale === DEFAULT_LOCALE ? '' : locale, path.replace(/^\/+|\/+$/g, '')].filter(Boolean);
    return parts.length ? `/${parts.join('/')}/` : '/';
};

export const format_date = (date: Date, locale: Locale): string =>
    date.toLocaleDateString(LOCALES[locale].date, {year: 'numeric', month: 'long', day: 'numeric'});

/** Main menu, shared by the header and the footer: plain links for now, no dropdowns. */
export const main_nav = (locale: Locale): {label: string; href: string}[] => {
    const ui = t(locale);
    const home = locale_url(locale);
    return [
        {label: ui.nav_work, href: `${home}#work`},
        ...(SHOW_ABOUT ? [{label: ui.nav_meet, href: `${home}#about`}] : []),
        {label: ui.nav_books, href: `${home}#books`},
    ];
};

// ── Posts ───────────────────────────────────────────────────────────────

export type Post = CollectionEntry<'blog'>;

/** blog/<slug>/<locale>.mdx has the id "<slug>/<locale>" */
export const post_slug = (post: Post): string => post.id.split('/')[0];
export const post_locale = (post: Post): Locale => post.id.split('/')[1] as Locale;
export const post_url = (post: Post): string => locale_url(post_locale(post), post_slug(post));

/** All posts in a locale, newest first. */
export async function get_posts(locale: Locale): Promise<Post[]> {
    return (await getCollection('blog', (post) => post_locale(post) === locale))
        .sort((a, b) => b.data.published_date.valueOf() - a.data.published_date.valueOf());
}

/** Locale → URL of the same post in every language it is translated into. */
export async function get_post_alternates(post: Post): Promise<Partial<Record<Locale, string>>> {
    const slug = post_slug(post);
    const translations = await getCollection('blog', (entry) => post_slug(entry) === slug);
    return Object.fromEntries(translations.map((entry) => [post_locale(entry), post_url(entry)]));
}

/** Locale → URL of the homepage in every language. */
export const home_alternates = (): Record<Locale, string> =>
    Object.fromEntries(LOCALE_CODES.map((locale) => [locale, locale_url(locale)])) as Record<Locale, string>;

// ── Homepage statement ─────────────────────────────────────────────────
// Plain text, plus keywords that link to a post (by its folder name) and show its cover inline.
// A keyword whose post is missing in that language is shown as plain bold text.

export type StatementPart = string | {keyword: string; post: string};

const STATEMENT: Record<Locale, StatementPart[]> = {
    en: [
        'I write ', {keyword: 'code', post: 'scssleon-config-driven-css'},
        ' that stays fast and simple, build ', {keyword: 'infrastructure', post: 'infrastructure-as-code-for-one'},
        ' that keeps running on its own, and read ', {keyword: 'books', post: 'what-i-read-this-year'},
        ' that change how I think about both.',
    ],
    de: [
        'Ich schreibe ', {keyword: 'Code', post: 'scssleon-config-driven-css'},
        ', der schnell und einfach bleibt, baue ', {keyword: 'Infrastruktur', post: 'infrastructure-as-code-for-one'},
        ', die von selbst läuft, und lese ', {keyword: 'Bücher', post: 'what-i-read-this-year'},
        ', die verändern, wie ich über beides denke.',
    ],
    ru: [
        'Я пишу ', {keyword: 'код', post: 'scssleon-config-driven-css'},
        ', который остаётся быстрым и простым, строю ', {keyword: 'инфраструктуру', post: 'infrastructure-as-code-for-one'},
        ', которая работает сама по себе, и читаю ', {keyword: 'книги', post: 'what-i-read-this-year'},
        ', которые меняют мой взгляд и на то, и на другое.',
    ],
};

export const statement = (locale: Locale): StatementPart[] => STATEMENT[locale];

// ── Homepage intro ─────────────────────────────────────────────────────
// A paragraph in dark text with quieter asides (note), pastel highlighted links (pill)
// and a project name with its mark (brand), then a call-to-action line.
// Links that start with http open in a new tab.

export type PillTone = 'butter' | 'sky' | 'mint' | 'lilac' | 'peach';
export type IntroPart =
    | string
    | {note: string}
    | {pill: string; href: string; tone: PillTone}
    | {brand: string; href: string};
export type Intro = {text: IntroPart[]; cta: IntroPart[]};

const SCSSLEON_URL = 'https://github.com/nulllogic/scssleon';
const GITHUB_URL = 'https://github.com/vladimirlukyanov';
const INSTAGRAM_URL = 'https://www.instagram.com/lukyanov.vladimir/';

const INTRO: Record<Locale, Intro> = {
    en: {
        text: [
            'I’m Vladimir, a software engineer. More than a decade of building systems that stay fast and easy to maintain, from full-stack apps to cloud infrastructure. Lately I’m working on ',
            {brand: 'SCSSLEON', href: SCSSLEON_URL},
            {note: ', a config-driven CSS framework, for styles you can still read a year later. '},
            'I think out loud in ', {pill: 'writing', href: '#stories', tone: 'butter'},
            {note: ', and live on '}, {pill: 'GitHub', href: GITHUB_URL, tone: 'sky'},
            {note: ' and '}, {pill: 'Instagram', href: INSTAGRAM_URL, tone: 'lilac'},
            {note: '.'},
        ],
        cta: [{note: 'Got something in mind? '}, {pill: 'work with me', href: '#about', tone: 'peach'}],
    },
    de: {
        text: [
            'Ich bin Vladimir, Softwareentwickler. Seit über zehn Jahren baue ich Systeme, die schnell und gut wartbar bleiben, von Full-Stack-Anwendungen bis zur Cloud-Infrastruktur. Zurzeit arbeite ich an ',
            {brand: 'SCSSLEON', href: SCSSLEON_URL},
            {note: ', einem konfigurationsgetriebenen CSS-Framework, für Styles, die man auch nach einem Jahr noch lesen kann. '},
            'Ich denke laut in ', {pill: 'Beiträgen', href: '#stories', tone: 'butter'},
            {note: ' und bin auf '}, {pill: 'GitHub', href: GITHUB_URL, tone: 'sky'},
            {note: ' und '}, {pill: 'Instagram', href: INSTAGRAM_URL, tone: 'lilac'},
            {note: ' unterwegs.'},
        ],
        cta: [{note: 'Etwas im Sinn? '}, {pill: 'lass uns zusammenarbeiten', href: '#about', tone: 'peach'}],
    },
    ru: {
        text: [
            'Я Владимир, инженер-программист. Больше десяти лет строю системы, которые остаются быстрыми и простыми в поддержке, от full-stack-приложений до облачной инфраструктуры. Сейчас работаю над ',
            {brand: 'SCSSLEON', href: SCSSLEON_URL},
            {note: ', CSS-фреймворком на конфигурации, для стилей, которые легко читать и через год. '},
            'Размышляю вслух в ', {pill: 'статьях', href: '#stories', tone: 'butter'},
            {note: ', а живу на '}, {pill: 'GitHub', href: GITHUB_URL, tone: 'sky'},
            {note: ' и в '}, {pill: 'Instagram', href: INSTAGRAM_URL, tone: 'lilac'},
            {note: '.'},
        ],
        cta: [{note: 'Есть идея? '}, {pill: 'давайте работать вместе', href: '#about', tone: 'peach'}],
    },
};

export const intro = (locale: Locale): Intro => INTRO[locale];
