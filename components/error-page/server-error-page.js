import React from 'react';
import ErrorPage from './error-page';
import Button from '../button/button';
import { getCopy } from '../../lib/copy';

// 500 copy, rendered by pages/_error.js for every status code except 404.
// "Try again" reloads the route that failed.
export default function ServerErrorPage({ code = 500, layout, locale }) {
    const copy = getCopy(locale).errors.serverError;

    return (
        <ErrorPage
            code={code}
            layout={layout}
            copy={copy}
            actions={(
                <>
                    <Button label={copy.retry} variant="dark" onClick={() => window.location.reload()} />
                    <Button href="/" label={copy.home} />
                </>
            )}
        />
    );
}
