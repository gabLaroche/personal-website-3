// Pale colours rotate across cards, pills and tiles so neighbouring items differ.
// The values live in styles/globals.css; these are references to them.
export const PALE_COLOURS = ['var(--mint)', 'var(--yellow)', 'var(--pink-pale)', 'var(--blue-pale)', 'var(--peach-pale)', 'var(--lilac-pale)', 'var(--butter-pale)'];
export const CARD_TINTS = ['var(--mint)', 'var(--peach-pale)', 'var(--lilac-pale)', 'var(--butter-pale)', 'var(--blue-pale)', 'var(--pink-pale)'];
export const CARD_TILTS = ['-1.5deg', '1deg', '-0.75deg', '1.25deg', '-1deg', '0.75deg'];
export const TILE_TILTS = ['-1deg', '1deg', '0.75deg', '-0.75deg'];

export const pick = (list, index) => list[index % list.length];

// Contentful Images API URL. Served as WebP at quality 80 unless overridden:
// photos and screenshots are several times smaller than the stored PNG/JPEG.
export function contentfulImage(url, params = {}) {
    if (!url) return undefined;
    // Contentful returns protocol-relative URLs (`//images.ctfassets.net/...`); always use HTTPS.
    const absolute = url.startsWith('//') ? `https:${url}` : url;
    return `${absolute}?${new URLSearchParams({ fm: 'webp', q: '80', ...params })}`;
}

// Plain text of a markdown string's first sentence, used as a card one-liner.
export function firstSentence(markdown = '') {
    const text = markdown
        .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
        .replace(/[*_`#>]/g, '')
        .replace(/\s+/g, ' ')
        .trim();
    const match = text.match(/^.+?[.!?](\s|$)/);
    return (match ? match[0] : text).trim();
}

// Splits a markdown string into its first paragraph and the rest.
export function splitFirstParagraph(markdown = '') {
    const parts = markdown.trim().split(/\n\s*\n/);
    return [parts[0] || '', parts.slice(1).join('\n\n')];
}

// "https://github.com/user/repo" -> "user/repo", "https://site.app/" -> "site.app"
export function prettyUrl(url = '') {
    try {
        const { hostname, pathname } = new URL(url);
        const path = pathname.replace(/\/$/, '');
        if (hostname.endsWith('github.com')) return path.replace(/^\//, '');
        return hostname.replace(/^www\./, '') + path;
    } catch (e) {
        return url;
    }
}
