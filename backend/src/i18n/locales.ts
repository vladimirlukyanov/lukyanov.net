// Plain data, no Astro imports: astro.config.mjs reads it too.
export const LOCALES = {
    en: {label: 'English', short: 'EN', date: 'en-US', og: 'en_US'},
    de: {label: 'Deutsch', short: 'DE', date: 'de-DE', og: 'de_DE'},
    ru: {label: 'Русский', short: 'RU', date: 'ru-RU', og: 'ru_RU'},
} as const;

export type Locale = keyof typeof LOCALES;

export const DEFAULT_LOCALE: Locale = 'en';
export const LOCALE_CODES = Object.keys(LOCALES) as Locale[];
