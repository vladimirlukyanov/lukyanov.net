/** Minutes it takes to read an MDX text, at 200 words per minute (the same count as on nulllab.net). */
export const reading_minutes = (body = ''): number => {
    const words = body
        .replace(/^import .*$/gm, '')
        // Components and their props, e.g. the numbers of a chart
        .replace(/<[^>]+>/g, '')
        .trim()
        .split(/\s+/);
    return Math.max(1, Math.round(words.length / 200));
};
