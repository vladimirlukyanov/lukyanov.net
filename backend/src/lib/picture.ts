import type {ImageMetadata} from 'astro';
import {getImage} from 'astro:assets';

/** The <source> attributes of one image in AVIF and WebP, for a <picture> that shows another crop on phones. */
export const picture_sources = (src: ImageMetadata, widths: number[], sizes: string, media?: string) =>
    Promise.all((['avif', 'webp'] as const).map(async (format) => {
        const {srcSet} = await getImage({src, format, widths, sizes});
        return {type: `image/${format}`, srcset: srcSet.attribute, sizes, media};
    }));

/** Phones: below the sm breakpoint */
export const PHONE = '(max-width: 639.98px)';
