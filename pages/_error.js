import React from 'react';
import { useRouter } from 'next/router';
import ErrorPage from '../components/error-page/error-page';
import { getErrorPageContent } from '../lib/error-page-props';

// There is deliberately no pages/404.js or pages/500.js: Next 10 prebuilds
// those and serves them with `s-maxage=31536000`, ignoring any header we set,
// so the CDN would keep a 404 for up to a year (e.g. a project URL visited
// before it was published). Rendering here lets us choose the cache header.
function ErrorPageRoute({ statusCode, layout, content, locale }) {
    const router = useRouter();

    return <ErrorPage code={statusCode || 500} layout={layout} content={content} locale={locale || router.locale} />;
}

ErrorPageRoute.getInitialProps = async ({ res, err, locale }) => {
    const statusCode = res ? res.statusCode : err ? err.statusCode || 500 : 404;

    if (res) {
        // Short 404 cache: random-URL scans don't each hit Contentful, and a newly
        // published project is reachable within a minute.
        res.setHeader('Cache-Control', statusCode === 404 ? 'public, s-maxage=60' : 'no-store');
    }

    const { layout, content } = await getErrorPageContent(statusCode, locale);
    return { statusCode, layout, content, locale: locale || null };
};

export default ErrorPageRoute;
