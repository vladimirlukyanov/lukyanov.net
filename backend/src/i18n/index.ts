// Languages of the site.
//
// - English is the default and lives at the root: /, /some-post/
// - Every other language has its own prefix: /de/, /de/some-post/
// - A post is translated by adding a file next to it: blog/<slug>/en.mdx, de.mdx, ru.mdx
//
// To add a language: add it to LOCALES (./locales.ts) and to UI below.
import {getCollection, getEntry, type CollectionEntry} from 'astro:content';
import {
    CURRENT_COUNTRY, SECTIONS, SECTION_CATEGORIES, SOCIAL_LINKS,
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
        by: 'By',
        published: 'Published',
        reading_time: 'min read',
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
        by: 'Von',
        published: 'Veröffentlicht',
        reading_time: 'Min. Lesezeit',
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
        by: 'Автор:',
        published: 'Опубликовано',
        reading_time: 'мин чтения',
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

/** 'December 16, 2026', or 'Wednesday, Dec 16, 2026' under the author’s name */
export const format_date = (date: Date, locale: Locale, style: 'long' | 'byline' = 'long'): string =>
    date.toLocaleDateString(LOCALES[locale].date, {
        year: 'numeric', day: 'numeric', timeZone: 'UTC',
        ...(style === 'byline' ? {weekday: 'long', month: 'short'} : {month: 'long'}),
    });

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
type ContactText = Record<'description' | 'lead' | 'email' | 'email_note' | 'privacy' | 'location' | 'notice' | 'name' | 'country' | 'address' | 'phone' | 'tax_id' | 'hosting' | 'missing' | typeof SOCIAL_LINKS[number]['icon'], string>;

const CONTACT_TEXT: Record<Locale, ContactText> = {
    en: {
        description: 'How to reach Vladimir Lukyanov.',
        lead: 'Got a question, found a mistake or want to use something from this website? Write to me.',
        email: 'Email',
        email_note: 'For anything, including privacy requests.',
        instagram: 'Send me a message, also about privacy or the terms of use.',
        github: 'For my open-source projects: open an issue in the project it’s about.',
        privacy: 'What happens to your message:',
        location: 'Current location',
        notice: 'Legal notice',
        name: 'Vladimir Lukyanov',
        country: 'Turkey',
        address: 'Address',
        phone: 'Phone',
        tax_id: 'Tax number',
        hosting: 'Hosting',
        missing: 'missing, needed before this section can go live',
    },
    de: {
        description: 'So erreichst du Vladimir Lukyanov.',
        lead: 'Du hast eine Frage, hast einen Fehler gefunden oder möchtest etwas von dieser Website verwenden? Schreib mir.',
        email: 'E-Mail',
        email_note: 'Für alles, auch für Anfragen zum Datenschutz.',
        instagram: 'Schick mir eine Nachricht, auch zu Datenschutz oder Nutzungsbedingungen.',
        github: 'Für meine Open-Source-Projekte: Öffne ein Issue im jeweiligen Projekt.',
        privacy: 'Was mit deiner Nachricht passiert:',
        location: 'Aktueller Standort',
        notice: 'Impressum',
        name: 'Vladimir Lukyanov',
        country: 'Türkei',
        address: 'Anschrift',
        phone: 'Telefon',
        tax_id: 'Steuernummer',
        hosting: 'Hosting',
        missing: 'fehlt, nötig vor der Veröffentlichung dieses Abschnitts',
    },
    ru: {
        description: 'Как связаться с Владимиром Лукьяновым.',
        lead: 'Есть вопрос, нашли ошибку или хотите использовать что-то с этого сайта? Напишите мне.',
        email: 'Почта',
        email_note: 'По любым вопросам, в том числе о конфиденциальности.',
        instagram: 'Напишите мне сообщение, в том числе о конфиденциальности или условиях использования.',
        github: 'Для моих open-source-проектов: создайте issue в нужном проекте.',
        privacy: 'Что происходит с вашим сообщением:',
        location: 'Сейчас я здесь',
        notice: 'Сведения о владельце сайта',
        name: 'Владимир Лукьянов (Vladimir Lukyanov)',
        country: 'Турция',
        address: 'Адрес',
        phone: 'Телефон',
        tax_id: 'Налоговый номер',
        hosting: 'Хостинг',
        missing: 'не указано, нужно до публикации этого раздела',
    },
};

export const contact_text = (locale: Locale): ContactText => CONTACT_TEXT[locale];

/** Name of CURRENT_COUNTRY. English keeps "Turkey", where the built-in list says "Türkiye". */
export const current_country = (locale: Locale): string =>
    locale === 'en' && CURRENT_COUNTRY === 'TR' ? 'Turkey' : new Intl.DisplayNames(locale, {type: 'region'}).of(CURRENT_COUNTRY) ?? CURRENT_COUNTRY;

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
                '. Lately, I’ve been working on ', {keyword: 'SCSSLEON', post: 'scssleon-config-driven-css'},
                ' and some of my other ', {keyword: 'open source projects', category: 'open-source'}, '.',
            ],
            stories_title: 'Latest from my work',
            image_alt: 'Collage: a man in a patterned tracksuit looks up, surrounded by formulas, a wireframe torus, a microchip, mountains and cactus flowers',
            explore: 'Explore work',
        },
        meet: {
            description: 'My freelance journey, how I work, where technology is headed, my open source projects and the things that inspire me.',
            statement: [
                'Read about ', {keyword: 'my freelance journey', category: 'freelancing'},
                ', explore the ', {keyword: 'projects I’ve built', section: 'work', image: 'projects'},
                ', and discover ', {keyword: 'how I work', category: 'how-i-work'},
                '. I also write about ', {keyword: 'where technology is headed', category: 'technology'},
                ', share my ', {keyword: 'open source projects', category: 'open-source'},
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
                '. In letzter Zeit arbeite ich an ', {keyword: 'SCSSLEON', post: 'scssleon-config-driven-css'},
                ' und an einigen meiner anderen ', {keyword: 'Projekte, die Open Source sind', category: 'open-source'}, '.',
            ],
            stories_title: 'Neues aus meiner Arbeit',
            image_alt: 'Collage: Ein Mann in gemusterter Trainingsjacke blickt nach oben, umgeben von Formeln, einem Drahtgitter-Torus, einem Mikrochip, Bergen und Kaktusblüten',
            explore: 'Arbeit entdecken',
        },
        meet: {
            description: 'Mein Weg als Freelancer, wie ich arbeite, wohin sich Technologie entwickelt, meine Open-Source-Projekte und was mich inspiriert.',
            statement: [
                'Lies über ', {keyword: 'meinen Weg als Freelancer', category: 'freelancing'},
                ', entdecke ', {keyword: 'meine Projekte', section: 'work', image: 'projects'},
                ' und erfahre, ', {keyword: 'wie ich arbeite', category: 'how-i-work'},
                '. Ich schreibe auch darüber, ', {keyword: 'wohin sich Technologie entwickelt', category: 'technology'},
                ', teile ', {keyword: 'meinen Code als Open Source', category: 'open-source'},
                ' und sammle ', {keyword: 'Dinge, die mich inspirieren', category: 'things-i-love'}, '.',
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
                '. В последнее время я работаю над ', {keyword: 'SCSSLEON', post: 'scssleon-config-driven-css'},
                ' и некоторыми другими своими ', {keyword: 'проектами с открытым кодом', category: 'open-source'}, '.',
            ],
            stories_title: 'Новое о работе',
            image_alt: 'Коллаж: мужчина в узорчатой спортивной куртке смотрит вверх, вокруг формулы, каркасный тор, микрочип, горы и цветы кактуса',
            explore: 'Всё о работе',
        },
        meet: {
            description: 'Мой путь во фрилансе, как я работаю, куда движутся технологии, мои open-source-проекты и то, что меня вдохновляет.',
            statement: [
                'Здесь можно прочитать про ', {keyword: 'мой путь во фрилансе', category: 'freelancing'},
                ', посмотреть ', {keyword: 'мои проекты', section: 'work', image: 'projects'},
                ' и понять, ', {keyword: 'как я работаю', category: 'how-i-work'},
                '. Ещё я пишу о том, ', {keyword: 'куда движутся технологии', category: 'technology'},
                ', делюсь своим ', {keyword: 'открытым кодом', category: 'open-source'},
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
// (SECTION_CATEGORIES in consts.ts), or one of their own: /open-source/ (SINGLE_CATEGORIES).

const CATEGORY_LABELS: Record<Locale, Record<Category, string>> = {
    en: {
        development: 'Development',
        infrastructure: 'Infrastructure',
        'open-source': 'Open source',
        career: 'Career',
        personal: 'Personal',
        books: 'Books',
        freelancing: 'Freelancing',
        'how-i-work': 'How I work',
        technology: 'How I choose technology',
        'things-i-love': 'Things I love',
    },
    de: {
        development: 'Entwicklung',
        infrastructure: 'Infrastruktur',
        'open-source': 'Open Source',
        career: 'Karriere',
        personal: 'Persönliches',
        books: 'Bücher',
        freelancing: 'Freelancing',
        'how-i-work': 'So arbeite ich',
        technology: 'So wähle ich Technologien aus',
        'things-i-love': 'Was ich liebe',
    },
    ru: {
        development: 'Разработка',
        infrastructure: 'Инфраструктура',
        'open-source': 'Open source',
        career: 'Карьера',
        personal: 'Личное',
        books: 'Книги',
        freelancing: 'Фриланс',
        'how-i-work': 'Как я работаю',
        technology: 'Как я выбираю технологии',
        'things-i-love': 'Что я люблю',
    },
};

export type CategoryText = {
    /** The title of the page. Menus and posts show the shorter name from CATEGORY_LABELS */
    title: string;
    /** Search results and link previews */
    description: string;
    /** The text under the title, for a page without a full text in content/pages */
    intro?: string;
    /** Describes the picture of the page (IMAGES in views/category.astro) */
    image_alt?: string;
};

const CATEGORY_TEXT: Record<Locale, Record<PageCategory, CategoryText>> = {
    en: {
        freelancing: {
            title: 'Freelancing',
            description: 'My first freelance job paid about five dollars. Years later, I was working with Fortune 500 teams. The hardest lesson came somewhere in between.',
            image_alt: 'An illustration of a man lying on top of an old computer monitor, fitting a rounded corner into a browser window. A note on the monitor says “$5”.',
        },
        'how-i-work': {
            title: 'How I work',
            description: 'How I approach a project, from the first question to the right solution.',
            image_alt: 'An illustration of a sketch becoming a website. On the left, a hand draws a page on graph paper with an orange pencil. On the right, another hand places a branch of oranges on the finished page. A hot-air balloon and a bee float above.',
        },
        technology: {
            title: 'How I choose technology',
            description: 'Why I start with the people who know the business, when a rewrite isn’t worth paying for, and what I reach for when I get a blank page.',
            image_alt: 'An illustration of a man with a phone in his hands, sitting on top of a laptop. The laptop and a large phone beside it show the same page about a spotted moth. Around them are big green leaves, red blossoms, a green bird and a moth in flight.',
        },
        'open-source': {
            title: 'Open source',
            description: 'Tools I built for my own websites and shared: a CSS framework, smaller images and website hosting.',
            intro: 'This website runs on a few tools I built myself and then shared. SCSSLEON handles the styles, astro-kompressor makes the images smaller, and a Terraform module sets up the hosting. The code is public, so you can read it, use it in your own project, or tell me what’s broken.',
        },
        'things-i-love': {
            title: 'Things I love',
            description: 'A growing collection of favorites, old and new, and why they matter to me.',
            intro: 'Some things stay with us for years. A game we played growing up, a film we keep returning to, a piece of software that feels just right. This is my growing collection of favorites, old and new, with a few words about why they matter to me.',
        },
    },
    de: {
        freelancing: {
            title: 'Freelancing',
            description: 'Mein erster Freelance-Job brachte ungefähr fünf Dollar ein. Jahre später arbeitete ich mit Fortune-500-Teams. Die schwerste Lektion kam irgendwo dazwischen.',
            image_alt: 'Illustration: Ein Mann liegt auf einem alten Computermonitor und setzt eine runde Ecke in ein Browserfenster ein. Auf einem Zettel am Monitor steht „$5“.',
        },
        'how-i-work': {
            title: 'So arbeite ich',
            description: 'Wie ich an ein Projekt herangehe, von der ersten Frage bis zur passenden Lösung.',
            image_alt: 'Illustration: Aus einer Skizze wird eine Website. Links zeichnet eine Hand mit einem orangefarbenen Bleistift eine Seite auf kariertes Papier, rechts legt eine andere Hand einen Orangenzweig auf die fertige Seite. Darüber schweben ein Heißluftballon und eine Biene.',
        },
        technology: {
            title: 'So wähle ich Technologien aus',
            description: 'Warum ich bei den Menschen anfange, die das Geschäft kennen, wann sich ein Neubau nicht lohnt und wozu ich greife, wenn ich ein leeres Blatt bekomme.',
            image_alt: 'Illustration: Ein Mann mit einem Telefon in den Händen sitzt auf einem Laptop. Der Laptop und ein großes Telefon daneben zeigen dieselbe Seite über einen gefleckten Nachtfalter. Ringsum große grüne Blätter, rote Blüten, ein grüner Vogel und ein fliegender Falter.',
        },
        'open-source': {
            title: 'Open Source',
            description: 'Werkzeuge, die ich für meine eigenen Websites gebaut und veröffentlicht habe: ein CSS-Framework, kleinere Bilder und Website-Hosting.',
            intro: 'Diese Website läuft mit ein paar Werkzeugen, die ich selbst gebaut und dann veröffentlicht habe. SCSSLEON kümmert sich um das Aussehen, astro-kompressor macht die Bilder kleiner, und ein Terraform-Modul richtet das Hosting ein. Der Code ist öffentlich: Du kannst ihn lesen, in deinem eigenen Projekt verwenden oder mir sagen, was nicht funktioniert.',
        },
        'things-i-love': {
            title: 'Was ich liebe',
            description: 'Eine wachsende Sammlung von Lieblingsdingen, alten und neuen, und warum sie mir wichtig sind.',
            intro: 'Manches begleitet uns über Jahre. Ein Spiel aus der Kindheit, ein Film, zu dem wir immer wieder zurückkehren, eine Software, die sich genau richtig anfühlt. Das ist meine wachsende Sammlung von Lieblingsdingen, alten und neuen, mit ein paar Worten dazu, warum sie mir wichtig sind.',
        },
    },
    ru: {
        freelancing: {
            title: 'Фриланс',
            description: 'За первую работу на фрилансе я получил около пяти долларов. Годы спустя я работал с командами из Fortune 500. Самый трудный урок случился где-то между ними.',
            image_alt: 'Иллюстрация: мужчина лежит на старом компьютерном мониторе и вставляет скруглённый угол в окно браузера. На мониторе листок с надписью «$5».',
        },
        'how-i-work': {
            title: 'Как я работаю',
            description: 'Как я подхожу к проекту: от первого вопроса до подходящего решения.',
            image_alt: 'Иллюстрация: набросок превращается в сайт. Слева рука рисует страницу оранжевым карандашом на бумаге в клетку, справа другая рука кладёт ветку с апельсинами на готовую страницу. Над ними воздушный шар и пчела.',
        },
        technology: {
            title: 'Как я выбираю технологии',
            description: 'Почему я начинаю с людей, которые знают бизнес, когда не стоит платить за переделку и что я беру, когда передо мной чистый лист.',
            image_alt: 'Иллюстрация: мужчина с телефоном в руках сидит на крышке ноутбука. На ноутбуке и на большом телефоне рядом открыта одна и та же страница о пятнистом мотыльке. Вокруг большие зелёные листья, красные цветы, зелёная птица и летящий мотылёк.',
        },
        'open-source': {
            title: 'Open source',
            description: 'Инструменты, которые я сделал для своих сайтов и выложил в открытый доступ: CSS-фреймворк, сжатие изображений и хостинг сайта.',
            intro: 'Этот сайт работает на нескольких инструментах, которые я сделал сам, а потом выложил в открытый доступ. SCSSLEON отвечает за стили, astro-kompressor уменьшает изображения, а модуль Terraform настраивает хостинг. Код открыт: его можно читать, использовать в своём проекте или написать мне, что сломалось.',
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

/** The full text of a category page (content/pages), if there is one. */
export const get_category_page = (locale: Locale, category: PageCategory) => getEntry('pages', `${category}/${locale}`);

/** The topic page a category page belongs to, if any */
export const category_section = (category: PageCategory): Section | undefined =>
    SECTIONS.find((section) => (SECTION_CATEGORIES[section] as readonly PageCategory[]).includes(category));

/** ('de', 'freelancing') → /de/meet-vladimir/freelancing/, ('de', 'open-source') → /de/open-source/ */
export const category_url = (locale: Locale, category: PageCategory): string => {
    const section = category_section(category);
    return locale_url(locale, section ? `${section_slug(section)}/${category}` : category);
};

/** Posts of a category, newest first. */
export const get_category_posts = async (locale: Locale, category: Category): Promise<Post[]> =>
    (await get_posts(locale)).filter((post) => post.data.category === category);

/** Every category page under a topic page, for getStaticPaths. The others: SINGLE_CATEGORIES */
export const CATEGORY_PAGES: {section: Section; category: PageCategory}[] =
    SECTIONS.flatMap((section) => SECTION_CATEGORIES[section].map((category) => ({section, category})));

/** Locale → URL of a category page in every language. */
export const category_alternates = (category: PageCategory): Record<Locale, string> =>
    Object.fromEntries(LOCALE_CODES.map((locale) => [locale, category_url(locale, category)])) as Record<Locale, string>;
