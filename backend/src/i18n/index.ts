// Languages of the site.
//
// - English is the default and lives at the root: /, /some-post/
// - Every other language has its own prefix: /de/, /de/some-post/
// - A post is translated by adding a file next to it: blog/<slug>/en.mdx, de.mdx, ru.mdx
//
// To add a language: add it to LOCALES (./locales.ts) and to UI below.
import {getCollection, type CollectionEntry} from 'astro:content';
import {
    SECTIONS, SECTION_CATEGORIES, SOCIAL_LINKS,
    type Category, type LegalSlug, type PageCategory, type Section,
} from '~/consts';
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
        more_about_me: 'More about me',
        no_stories_yet: 'The first stories are on their way.',
        social: 'Elsewhere',
        contact: 'Contact me',
        rights: 'All rights reserved.',
        'privacy-policy': 'Privacy Policy',
        'terms-of-use': 'Terms of Use',
        new_tab: 'opens in a new tab',
        video_play: 'Play video',
        video_pause: 'Pause video',
        video_alt: 'A man with a backpack walks along a track across a green mountain meadow, toward peaks in the clouds',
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
        more_about_me: 'Mehr über mich',
        no_stories_yet: 'Die ersten Beiträge sind unterwegs.',
        social: 'Anderswo',
        contact: 'Kontakt',
        rights: 'Alle Rechte vorbehalten.',
        'privacy-policy': 'Datenschutzerklärung',
        'terms-of-use': 'Nutzungsbedingungen',
        new_tab: 'öffnet in einem neuen Tab',
        video_play: 'Video abspielen',
        video_pause: 'Video anhalten',
        video_alt: 'Ein Mann mit Rucksack geht auf einem Feldweg über eine grüne Bergwiese, auf wolkenverhangene Gipfel zu',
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
        more_about_me: 'Ещё обо мне',
        no_stories_yet: 'Первые статьи скоро появятся.',
        social: 'Я в сети',
        contact: 'Связаться со мной',
        rights: 'Все права защищены.',
        'privacy-policy': 'Политика конфиденциальности',
        'terms-of-use': 'Условия использования',
        new_tab: 'откроется в новой вкладке',
        video_play: 'Включить видео',
        video_pause: 'Остановить видео',
        video_alt: 'Мужчина с рюкзаком идёт по дороге через зелёный горный луг к вершинам в облаках',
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

/** Main menu, shared by the header (with a dropdown each) and the footer. */
export const main_nav = (locale: Locale): {section: Section; label: string; href: string}[] =>
    SECTIONS.map((section) => ({section, label: section_label(locale, section), href: section_url(locale, section)}));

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

// ── Legal pages: Privacy Policy, Terms of Use ──────────────────────────

export type LegalPage = CollectionEntry<'legal'>;

/** legal/<slug>/<locale>.mdx has the id "<slug>/<locale>" */
export const legal_slug = (page: LegalPage): LegalSlug => page.id.split('/')[0] as LegalSlug;
export const legal_locale = (page: LegalPage): Locale => page.id.split('/')[1] as Locale;

export const get_legal_pages = (locale: Locale): Promise<LegalPage[]> =>
    getCollection('legal', (page) => legal_locale(page) === locale);

/** Locale → URL of a page with the same slug in every language. */
export const page_alternates = (slug: string): Record<Locale, string> =>
    Object.fromEntries(LOCALE_CODES.map((locale) => [locale, locale_url(locale, slug)])) as Record<Locale, string>;

// ── Contact me ─────────────────────────────────────────────────────────

/** The notes next to each link are keyed by its `icon` in SOCIAL_LINKS */
type ContactText = Record<'description' | 'lead' | 'email' | 'email_note' | 'privacy' | typeof SOCIAL_LINKS[number]['icon'], string>;

const CONTACT_TEXT: Record<Locale, ContactText> = {
    en: {
        description: 'How to reach Vladimir Lukyanov.',
        lead: 'Got a question, found a mistake or want to use something from this website? Write to me.',
        email: 'Email',
        email_note: 'For anything, including privacy requests.',
        instagram: 'Send me a message, also about privacy or the terms of use.',
        github: 'For my open-source projects: open an issue in the project it’s about.',
        privacy: 'What happens to your message:',
    },
    de: {
        description: 'So erreichst du Vladimir Lukyanov.',
        lead: 'Du hast eine Frage, hast einen Fehler gefunden oder möchtest etwas von dieser Website verwenden? Schreib mir.',
        email: 'E-Mail',
        email_note: 'Für alles, auch für Anfragen zum Datenschutz.',
        instagram: 'Schick mir eine Nachricht, auch zu Datenschutz oder Nutzungsbedingungen.',
        github: 'Für meine Open-Source-Projekte: Öffne ein Issue im jeweiligen Projekt.',
        privacy: 'Was mit deiner Nachricht passiert:',
    },
    ru: {
        description: 'Как связаться с Владимиром Лукьяновым.',
        lead: 'Есть вопрос, нашли ошибку или хотите использовать что-то с этого сайта? Напишите мне.',
        email: 'Почта',
        email_note: 'По любым вопросам, в том числе о конфиденциальности.',
        instagram: 'Напишите мне сообщение, в том числе о конфиденциальности или условиях использования.',
        github: 'Для моих open-source-проектов: создайте issue в нужном проекте.',
        privacy: 'Что происходит с вашим сообщением:',
    },
};

export const contact_text = (locale: Locale): ContactText => CONTACT_TEXT[locale];

// ── Statements ─────────────────────────────────────────────────────────
// Plain text, plus keywords: dark, bold links. A keyword links to a topic page
// or to a post, and a post brings its own cover as the small image.

// The images of the other keywords are in components/homepage/statement (IMAGES).

export type StatementPart =
    | string
    | {keyword: string; section: Section; image?: 'projects'}
    | {keyword: string; category: PageCategory}
    | {keyword: string; post: string};

const STATEMENT: Record<Locale, StatementPart[]> = {
    en: [
        'My ', {keyword: 'work', section: 'work'},
        ' is driven by a passion for engineering, an obsession with detail, and a constant desire to make things simpler, faster, and better.',
    ],
    de: [
        'Meine ', {keyword: 'Arbeit', section: 'work'},
        ' ist geprägt von der Leidenschaft für Technik, der Besessenheit vom Detail und dem ständigen Wunsch, Dinge einfacher, schneller und besser zu machen.',
    ],
    ru: [
        'Моей ', {keyword: 'работой', section: 'work'},
        ' движут страсть к инженерному делу, одержимость деталями и постоянное желание делать всё проще, быстрее и лучше.',
    ],
};

export const statement = (locale: Locale): StatementPart[] => STATEMENT[locale];

// ── Topic pages: Work, Meet Vladimir, Books ────────────────────────────

const SECTION_SLUGS: Record<Section, string> = {work: 'work', meet: 'meet-vladimir', books: 'books'};

export type SectionText = {
    /** Search results and link previews, also the short text in the menu */
    description: string;
    /** What the image at the top shows, for screen readers */
    image_alt?: string;
    statement: StatementPart[];
    stories_title: string;
    /** Link to the page in the menu */
    explore: string;
};

const SECTION_TEXT: Record<Locale, Record<Section, SectionText>> = {
    en: {
        work: {
            description: 'Software, infrastructure and open source: what I build and what I learn from it.',
            statement: [
                'I build systems that stay fast and easy to maintain, from full-stack apps to ',
                {keyword: 'cloud infrastructure', post: 'infrastructure-as-code-for-one'},
                '. Lately I’m working on ', {keyword: 'SCSSLEON', post: 'scssleon-config-driven-css'},
                ', and I take notes on ', {keyword: 'open source', post: 'notes-from-open-source'}, ' along the way.',
            ],
            stories_title: 'Latest from my work',
            image_alt: 'Collage: a man in a patterned tracksuit looks up, surrounded by formulas, a wireframe torus, a microchip, mountains and cactus flowers',
            explore: 'Explore work',
        },
        meet: {
            description: 'My freelance journey, how I work, where technology is headed, my experiments and the things that inspire me.',
            statement: [
                'I’m Vladimir, a software engineer. More than a decade of building systems that stay fast and easy to maintain. Read about ',
                {keyword: 'my freelance journey', category: 'freelancing'},
                ', explore the ', {keyword: 'projects I’ve built', section: 'work', image: 'projects'},
                ', and discover ', {keyword: 'how I work', category: 'how-i-work'},
                '. I also write about ', {keyword: 'where technology is headed', category: 'technology'},
                ', document ', {keyword: 'my experiments', category: 'experiments'},
                ', and collect ', {keyword: 'things that inspire me', category: 'things-i-love'}, '.',
            ],
            stories_title: 'Latest about me',
            image_alt: 'Collage: portrait of Vladimir in front of an orange sun, with misty mountains, a quail on a stack of old books, a compass, a bee and a small orange tree',
            explore: 'Meet Vladimir',
        },
        books: {
            description: 'The books and ideas behind my notes on software and infrastructure.',
            statement: [
                'Behind my notes there is usually a book. Here is ',
                {keyword: 'what I read', post: 'what-i-read-this-year'},
                ', and how it changed the way I think about work, craft and attention.',
            ],
            stories_title: 'Latest on books',
            explore: 'Explore books',
        },
    },
    de: {
        work: {
            description: 'Software, Infrastruktur und Open Source: was ich baue und was ich dabei lerne.',
            statement: [
                'Ich baue Systeme, die schnell und gut wartbar bleiben, von Full-Stack-Anwendungen bis zur ',
                {keyword: 'Cloud-Infrastruktur', post: 'infrastructure-as-code-for-one'},
                '. Zurzeit arbeite ich an ', {keyword: 'SCSSLEON', post: 'scssleon-config-driven-css'},
                ' und schreibe nebenbei Notizen über ', {keyword: 'Open Source', post: 'notes-from-open-source'}, '.',
            ],
            stories_title: 'Neues aus meiner Arbeit',
            image_alt: 'Collage: Ein Mann in gemusterter Trainingsjacke blickt nach oben, umgeben von Formeln, einem Drahtgitter-Torus, einem Mikrochip, Bergen und Kaktusblüten',
            explore: 'Arbeit entdecken',
        },
        meet: {
            description: 'Mein Weg als Freelancer, wie ich arbeite, wohin sich Technologie entwickelt, meine Experimente und was mich inspiriert.',
            statement: [
                'Ich bin Vladimir, Softwareentwickler. Seit über zehn Jahren baue ich Systeme, die schnell und wartungsfreundlich bleiben. Lies über ',
                {keyword: 'meinen Weg als Freelancer', category: 'freelancing'},
                ', entdecke ', {keyword: 'meine Projekte', section: 'work', image: 'projects'},
                ' und erfahre, ', {keyword: 'wie ich arbeite', category: 'how-i-work'},
                '. Ich schreibe auch darüber, ', {keyword: 'wohin sich Technologie entwickelt', category: 'technology'},
                ', halte ', {keyword: 'meine Experimente', category: 'experiments'},
                ' fest und sammle ', {keyword: 'Dinge, die mich inspirieren', category: 'things-i-love'}, '.',
            ],
            stories_title: 'Neues über mich',
            image_alt: 'Collage: Porträt von Vladimir vor einer orangefarbenen Sonne, dazu Berge im Nebel, eine Wachtel auf einem Stapel alter Bücher, ein Kompass, eine Biene und ein Orangenbäumchen',
            explore: 'Vladimir kennenlernen',
        },
        books: {
            description: 'Die Bücher und Ideen hinter meinen Notizen über Software und Infrastruktur.',
            statement: [
                'Hinter meinen Notizen steckt meistens ein Buch. Hier steht, ',
                {keyword: 'was ich gelesen habe', post: 'what-i-read-this-year'},
                ' und wie es mein Denken über Arbeit, Handwerk und Aufmerksamkeit verändert hat.',
            ],
            stories_title: 'Neues über Bücher',
            explore: 'Bücher entdecken',
        },
    },
    ru: {
        work: {
            description: 'Программы, инфраструктура и open source: что я создаю и чему при этом учусь.',
            statement: [
                'Я строю системы, которые остаются быстрыми и простыми в поддержке, от full-stack-приложений до ',
                {keyword: 'облачной инфраструктуры', post: 'infrastructure-as-code-for-one'},
                '. Сейчас работаю над ', {keyword: 'SCSSLEON', post: 'scssleon-config-driven-css'},
                ' и по ходу дела пишу заметки об ', {keyword: 'open source', post: 'notes-from-open-source'}, '.',
            ],
            stories_title: 'Новое о работе',
            image_alt: 'Коллаж: мужчина в узорчатой спортивной куртке смотрит вверх, вокруг формулы, каркасный тор, микрочип, горы и цветы кактуса',
            explore: 'Всё о работе',
        },
        meet: {
            description: 'Мой путь во фрилансе, как я работаю, куда движутся технологии, мои эксперименты и то, что меня вдохновляет.',
            statement: [
                'Я Владимир, инженер-программист. Больше десяти лет строю системы, которые остаются быстрыми и простыми в поддержке. Здесь можно прочитать про ',
                {keyword: 'мой путь во фрилансе', category: 'freelancing'},
                ', посмотреть ', {keyword: 'мои проекты', section: 'work', image: 'projects'},
                ' и понять, ', {keyword: 'как я работаю', category: 'how-i-work'},
                '. Ещё я пишу о том, ', {keyword: 'куда движутся технологии', category: 'technology'},
                ', описываю ', {keyword: 'свои эксперименты', category: 'experiments'},
                ' и собираю ', {keyword: 'то, что меня вдохновляет', category: 'things-i-love'}, '.',
            ],
            stories_title: 'Новое обо мне',
            image_alt: 'Коллаж: портрет Владимира на фоне оранжевого солнца, вокруг горы в тумане, перепел на стопке старых книг, компас, пчела и апельсиновое деревце',
            explore: 'Познакомиться',
        },
        books: {
            description: 'Книги и идеи, которые стоят за моими заметками о программировании и инфраструктуре.',
            statement: [
                'За моими заметками обычно стоит книга. Здесь о том, ',
                {keyword: 'что я прочитал', post: 'what-i-read-this-year'},
                ' и как это изменило моё отношение к работе, ремеслу и вниманию.',
            ],
            stories_title: 'Новое о книгах',
            explore: 'Всё о книгах',
        },
    },
};

export const section_text = (locale: Locale, section: Section): SectionText => SECTION_TEXT[locale][section];

/** The name of a topic page: its title and its label in the menus */
export const section_label = (locale: Locale, section: Section): string => t(locale)[`nav_${section}`];

export const section_slug = (section: Section): string => SECTION_SLUGS[section];

/** ('de', 'meet') → /de/meet-vladimir/ */
export const section_url = (locale: Locale, section: Section): string => locale_url(locale, section_slug(section));

/** Locale → URL of a topic page in every language. */
export const section_alternates = (section: Section): Record<Locale, string> =>
    Object.fromEntries(LOCALE_CODES.map((locale) => [locale, section_url(locale, section)])) as Record<Locale, string>;

/** Posts of a topic page, newest first: the ones with the topic, and the ones in its categories. */
export const get_section_posts = async (locale: Locale, section: Section): Promise<Post[]> =>
    (await get_posts(locale)).filter((post) =>
        post.data.topics.includes(section) || (SECTION_CATEGORIES[section] as readonly Category[]).includes(post.data.category));

// ── Categories ──────────────────────────────────────────────────────────
// A post has one category. Some categories have a page under a topic page: /meet-vladimir/freelancing/
// (SECTION_CATEGORIES in consts.ts).

const CATEGORY_LABELS: Record<Locale, Record<Category, string>> = {
    en: {
        development: 'Development',
        infrastructure: 'Infrastructure',
        'open-source': 'Open source',
        career: 'Career',
        personal: 'Personal',
        books: 'Books',
        freelancing: 'Freelance years',
        'how-i-work': 'How I work',
        technology: 'Technology',
        experiments: 'Experiments',
        'things-i-love': 'Things I love',
    },
    de: {
        development: 'Entwicklung',
        infrastructure: 'Infrastruktur',
        'open-source': 'Open Source',
        career: 'Karriere',
        personal: 'Persönliches',
        books: 'Bücher',
        freelancing: 'Freelance-Jahre',
        'how-i-work': 'So arbeite ich',
        technology: 'Technologie',
        experiments: 'Experimente',
        'things-i-love': 'Was ich liebe',
    },
    ru: {
        development: 'Разработка',
        infrastructure: 'Инфраструктура',
        'open-source': 'Open source',
        career: 'Карьера',
        personal: 'Личное',
        books: 'Книги',
        freelancing: 'Годы фриланса',
        'how-i-work': 'Как я работаю',
        technology: 'Технологии',
        experiments: 'Эксперименты',
        'things-i-love': 'Что я люблю',
    },
};

export type CategoryText = {
    /** The title of the page. Menus and posts show the shorter name from CATEGORY_LABELS */
    title: string;
    /** Search results and link previews */
    description: string;
    /** The text under the title */
    intro: string;
};

const CATEGORY_TEXT: Record<Locale, Record<PageCategory, CategoryText>> = {
    en: {
        freelancing: {
            title: 'My freelance years',
            description: 'Working independently, and what it taught me besides writing software.',
            intro: 'I’ve spent much of my professional life working independently. Freelancing taught me how to write software, but it also taught me how to listen, negotiate, take responsibility and occasionally say no. Some of those lessons took considerably longer to learn than others.',
        },
        'how-i-work': {
            title: 'How I work',
            description: 'How I approach a project, from the first question to the right solution.',
            intro: 'When someone asks me to build something, I want to understand what they’re trying to achieve. Sometimes the answer is a new application. Sometimes it’s a small change to an existing one. Finding the right solution is the part of software engineering I enjoy most.',
        },
        technology: {
            title: 'My thoughts on technology',
            description: 'Where technology is headed, from AI to the web.',
            intro: 'Software keeps changing, and so do the questions around it. This is where I write about where technology is headed, from AI to the web.',
        },
        experiments: {
            title: 'My experiments',
            description: 'Experiments, prototypes and occasional failures that come out of following my curiosity.',
            intro: 'Some of my projects begin with a client request. Others begin with a question I can’t quite leave alone. This is where I keep the experiments, prototypes and occasional failures that come out of following my curiosity.',
        },
        'things-i-love': {
            title: 'Things I love',
            description: 'A growing collection of favorites, old and new, and why they matter to me.',
            intro: 'Some things stay with us for years. A game we played growing up, a film we keep returning to, a piece of software that feels just right. This is my growing collection of favorites, old and new, with a few words about why they matter to me.',
        },
    },
    de: {
        freelancing: {
            title: 'Meine Jahre als Freelancer',
            description: 'Selbstständig arbeiten und was ich dabei außer Programmieren gelernt habe.',
            intro: 'Einen großen Teil meines Berufslebens habe ich selbstständig gearbeitet. Als Freelancer habe ich gelernt, Software zu schreiben, aber auch zuzuhören, zu verhandeln, Verantwortung zu übernehmen und gelegentlich Nein zu sagen. Manche dieser Lektionen haben deutlich länger gedauert als andere.',
        },
        'how-i-work': {
            title: 'So arbeite ich',
            description: 'Wie ich an ein Projekt herangehe, von der ersten Frage bis zur passenden Lösung.',
            intro: 'Wenn mich jemand bittet, etwas zu bauen, möchte ich verstehen, was damit erreicht werden soll. Manchmal ist die Antwort eine neue Anwendung. Manchmal ist es eine kleine Änderung an einer bestehenden. Die richtige Lösung zu finden, macht mir an der Softwareentwicklung am meisten Freude.',
        },
        technology: {
            title: 'Meine Gedanken zur Technologie',
            description: 'Wohin sich Technologie entwickelt, von KI bis zum Web.',
            intro: 'Software verändert sich ständig, und mit ihr die Fragen, die sie aufwirft. Hier schreibe ich darüber, wohin sich Technologie entwickelt, von KI bis zum Web.',
        },
        experiments: {
            title: 'Meine Experimente',
            description: 'Experimente, Prototypen und gelegentliche Fehlschläge, die aus meiner Neugier entstehen.',
            intro: 'Manche meiner Projekte beginnen mit einem Kundenauftrag. Andere beginnen mit einer Frage, die mich nicht loslässt. Hier sammle ich die Experimente, Prototypen und gelegentlichen Fehlschläge, die entstehen, wenn ich meiner Neugier folge.',
        },
        'things-i-love': {
            title: 'Was ich liebe',
            description: 'Eine wachsende Sammlung von Lieblingsdingen, alten und neuen, und warum sie mir wichtig sind.',
            intro: 'Manches begleitet uns über Jahre. Ein Spiel aus der Kindheit, ein Film, zu dem wir immer wieder zurückkehren, eine Software, die sich genau richtig anfühlt. Das ist meine wachsende Sammlung von Lieblingsdingen, alten und neuen, mit ein paar Worten dazu, warum sie mir wichtig sind.',
        },
    },
    ru: {
        freelancing: {
            title: 'Мои годы фриланса',
            description: 'Самостоятельная работа и чему она меня научила, кроме программирования.',
            intro: 'Значительную часть профессиональной жизни я работаю самостоятельно. Фриланс научил меня писать программы, а ещё слушать, договариваться, брать на себя ответственность и иногда говорить «нет». Некоторые из этих уроков дались мне заметно дольше других.',
        },
        'how-i-work': {
            title: 'Как я работаю',
            description: 'Как я подхожу к проекту: от первого вопроса до подходящего решения.',
            intro: 'Когда меня просят что-то создать, я хочу понять, чего человек пытается добиться. Иногда ответом становится новое приложение. Иногда это небольшое изменение в уже существующем. Поиск правильного решения нравится мне в разработке больше всего.',
        },
        technology: {
            title: 'Мои мысли о технологиях',
            description: 'Куда движутся технологии: от ИИ до веба.',
            intro: 'Программы постоянно меняются, а вместе с ними и вопросы вокруг них. Здесь я пишу о том, куда движутся технологии: от ИИ до веба.',
        },
        experiments: {
            title: 'Мои эксперименты',
            description: 'Эксперименты, прототипы и случайные неудачи, которые рождаются из любопытства.',
            intro: 'Одни мои проекты начинаются с запроса клиента. Другие начинаются с вопроса, который не даёт мне покоя. Здесь я собираю эксперименты, прототипы и случайные неудачи, которые появляются, когда я следую за своим любопытством.',
        },
        'things-i-love': {
            title: 'Что я люблю',
            description: 'Растущая коллекция любимых вещей, старых и новых, и почему они для меня важны.',
            intro: 'Некоторые вещи остаются с нами на годы. Игра из детства, фильм, к которому мы возвращаемся снова и снова, программа, в которой всё на своём месте. Это моя растущая коллекция любимых вещей, старых и новых, и несколько слов о том, почему они для меня важны.',
        },
    },
};

export const category_label = (locale: Locale, category: Category): string => CATEGORY_LABELS[locale][category];

export const category_text = (locale: Locale, category: PageCategory): CategoryText => CATEGORY_TEXT[locale][category];

/** ('de', 'meet', 'freelancing') → /de/meet-vladimir/freelancing/ */
export const category_url = (locale: Locale, section: Section, category: PageCategory): string =>
    locale_url(locale, `${section_slug(section)}/${category}`);

/** Posts of a category, newest first. */
export const get_category_posts = async (locale: Locale, category: Category): Promise<Post[]> =>
    (await get_posts(locale)).filter((post) => post.data.category === category);

/** Every category page, for getStaticPaths. */
export const CATEGORY_PAGES: {section: Section; category: PageCategory}[] =
    SECTIONS.flatMap((section) => SECTION_CATEGORIES[section].map((category) => ({section, category})));

/** Locale → URL of a category page in every language. */
export const category_alternates = (section: Section, category: PageCategory): Record<Locale, string> =>
    Object.fromEntries(LOCALE_CODES.map((locale) => [locale, category_url(locale, section, category)])) as Record<Locale, string>;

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
