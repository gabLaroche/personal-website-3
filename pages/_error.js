import React from 'react';
import { useRouter } from 'next/router';
import NotFoundPage from '../components/error-page/not-found-page';
import ServerErrorPage from '../components/error-page/server-error-page';
import { getErrorPageLayout } from '../lib/error-page-props';

// Renders every error page (404, 500 and any other status) on each request.
//
// There is deliberately no pages/404.js or pages/500.js: Next 10 prebuilds
// those and serves them with `s-maxage=31536000`, ignoring any header we set,
// so the CDN would keep a 404 for up to a year (e.g. a project URL visited
// before it was published). Rendering here lets us choose the cache header.
function ErrorPage({ statusCode, layout, locale }) {
    const router = useRouter();
    const pageLocale = locale || router.locale;

    if (statusCode === 404) {
        return <NotFoundPage layout={layout} locale={pageLocale} />;
    }

    return <ServerErrorPage code={statusCode || 500} layout={layout} locale={pageLocale} />;
}

ErrorPage.getInitialProps = async ({ res, err, locale }) => {
    const statusCode = res ? res.statusCode : err ? err.statusCode || 500 : 404;

    if (res) {
        // 404s: cache briefly so scans of random URLs don't each hit Contentful,
        // while a newly published project is reachable within a minute.
        // Everything else (500s): never cache.
        res.setHeader('Cache-Control', statusCode === 404 ? 'public, s-maxage=60' : 'no-store');
    }

    return { statusCode, layout: await getErrorPageLayout(locale), locale: locale || null };
};

export default ErrorPage;
