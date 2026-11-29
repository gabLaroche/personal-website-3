import { getLayout, getErrorPage } from './api';
import { normalizeLocale } from './copy';

// Calls Contentful but never throws: an error page must still render when
// Contentful is the thing that's failing. Whatever can't be loaded is null.
async function safely(load, what) {
    try {
        return await load();
    } catch (error) {
        console.error(`Could not load the ${what} for the error page:`, error.message);
        return null;
    }
}

export async function getErrorPageContent(statusCode, locale) {
    const lang = normalizeLocale(locale);
    const [layout, content] = await Promise.all([
        safely(() => getLayout(lang), 'layout'),
        safely(() => getErrorPage(statusCode === 404 ? 404 : 500, lang), 'errorPage entry'),
    ]);
    return { layout, content };
}
