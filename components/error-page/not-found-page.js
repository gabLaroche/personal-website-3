import React from 'react';
import ErrorPage from './error-page';
import Button from '../button/button';
import { getCopy } from '../../lib/copy';

// 404 copy, rendered by pages/_error.js.
export default function NotFoundPage({ layout, locale }) {
    const copy = getCopy(locale).errors.notFound;

    return (
        <ErrorPage
            code={404}
            layout={layout}
            copy={copy}
            actions={(
                <>
                    <Button href="/" label={copy.home} variant="dark" />
                    <Button href="/projects" label={copy.projects} />
                </>
            )}
        />
    );
}
