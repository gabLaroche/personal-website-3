import React from 'react';
import classnames from 'classnames';
import Layout from '../layout/layout';
import Icon from '../icon/icon';
import Button from '../button/button';
import { getServerErrorFallback } from '../../lib/copy';
import styles from './error-page.module.css';

const DIGIT_COLOURS = {
    404: ['var(--mint)', 'var(--yellow)', 'var(--pink-pale)'],
    500: ['var(--peach-pale)', 'var(--lilac-pale)', 'var(--blue-pale)'],
};
const DIGIT_TILTS = ['-6deg', '4deg', '-3deg'];
const FALLBACK_COLOURS = DIGIT_COLOURS[404];

// A button is a `link` entry, or a `label` entry with no URL ("Try again"),
// which reloads the page.
function fromContentful(fields) {
    return {
        meta: fields.meta,
        title: fields.title,
        lead: fields.lead,
        buttons: [fields.primaryButton, fields.secondaryButton]
            .filter(button => button?.fields)
            .map(button => ({ label: button.fields.title, href: button.fields.url })),
    };
}

function fromFallback(fallback) {
    return { ...fallback, meta: { fields: { title: fallback.metaTitle } } };
}

// `content` is null when Contentful couldn't be reached.
export default function ErrorPage({ code, layout, content, locale }) {
    const page = content ? fromContentful(content) : fromFallback(getServerErrorFallback(locale));
    const colours = DIGIT_COLOURS[code] || FALLBACK_COLOURS;
    const digits = String(code).split('');
    const middle = Math.floor(digits.length / 2);

    return (
        <Layout layout={layout} config={page.meta}>
            <div className={styles.page}>
                <div className={styles.digits} aria-hidden="true">
                    {digits.map((digit, i) => (
                        <div
                            key={i}
                            className={classnames('tilt', styles.digit)}
                            style={{ background: colours[i % colours.length], '--tilt': DIGIT_TILTS[i % DIGIT_TILTS.length] }}
                        >
                            {digit}
                            {i === middle && <Icon name="bug-fill" className={styles.bug} />}
                        </div>
                    ))}
                </div>
                <div className={styles.text}>
                    <h1 className={styles.title}>{page.title}</h1>
                    {page.lead && <p className={styles.lead}>{page.lead}</p>}
                    <div className={styles.actions}>
                        {page.buttons.map((button, i) => (
                            <Button
                                key={i}
                                href={button.href}
                                label={button.label}
                                variant={i === 0 ? 'dark' : 'light'}
                                onClick={button.href ? undefined : () => window.location.reload()}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </Layout>
    );
}
