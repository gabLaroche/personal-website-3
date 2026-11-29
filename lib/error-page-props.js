import { getLayout } from './api';
import { normalizeLocale } from './copy';

// Header/footer for an error page. Never throws: an error page must still
// render when Contentful is the thing that's failing.
export async function getErrorPageLayout(locale) {
    try {
        return await getLayout(normalizeLocale(locale));
    } catch (error) {
        console.error('Could not load the layout for the error page:', error.message);
        return null;
    }
}
