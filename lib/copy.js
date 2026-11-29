// Shown when Contentful can't be reached. Keep in sync with the
// "500 - Server Error" `errorPage` entry.
const serverErrorFallback = {
    en: {
        metaTitle: 'Something went wrong | Gabriel Laroche',
        title: 'Something went wrong',
        lead: 'That one\'s on me, not you. Try again in a moment, or head back to the homepage.',
        buttons: [
            { label: 'Try again' },
            { label: 'Back to the homepage', href: '/' },
        ],
    },
    fr: {
        metaTitle: 'Un problème est survenu | Gabriel Laroche',
        title: 'Un problème est survenu',
        lead: 'C\'est de ma faute, pas la vôtre. Réessayez dans un instant, ou retournez à l\'accueil.',
        buttons: [
            { label: 'Réessayer' },
            { label: 'Retour à l\'accueil', href: '/' },
        ],
    },
};

export const FALLBACK_SITE_NAME = 'Gabriel Laroche';

// `en-CA` (the placeholder default locale, see lib/redirect-default-locale.js)
// is shown in English.
export function normalizeLocale(locale) {
    return locale === 'fr' ? 'fr' : 'en';
}

export function getServerErrorFallback(locale) {
    return serverErrorFallback[normalizeLocale(locale)];
}
