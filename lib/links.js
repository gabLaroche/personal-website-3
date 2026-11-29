// Every link to another site opens in a new tab.
export const isExternalUrl = (href) => typeof href === 'string' && /^https?:\/\//i.test(href);

export function externalLinkProps(href) {
    return isExternalUrl(href) ? { target: '_blank', rel: 'noopener noreferrer' } : {};
}
