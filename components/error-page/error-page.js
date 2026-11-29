import React from 'react';
import classnames from 'classnames';
import Layout from '../layout/layout';
import Icon from '../icon/icon';
import styles from './error-page.module.css';

const DIGIT_COLOURS = {
    404: ['var(--mint)', 'var(--yellow)', 'var(--pink-pale)'],
    500: ['var(--peach-pale)', 'var(--lilac-pale)', 'var(--blue-pale)'],
};
const DIGIT_TILTS = ['-6deg', '4deg', '-3deg'];
const FALLBACK_COLOURS = DIGIT_COLOURS[404];

// Shared layout for the 404, 500 and other error pages: the status code as
// big tilted digit cards, then a title, a lead line and two actions.
export default function ErrorPage({ code, layout, copy, actions }) {
    const colours = DIGIT_COLOURS[code] || FALLBACK_COLOURS;
    const digits = String(code).split('');
    const middle = Math.floor(digits.length / 2);

    return (
        <Layout layout={layout} config={{ fields: { title: copy.metaTitle } }}>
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
                    <h1 className={styles.title}>{copy.title}</h1>
                    <p className={styles.lead}>{copy.lead}</p>
                    <div className={styles.actions}>{actions}</div>
                </div>
            </div>
        </Layout>
    );
}
