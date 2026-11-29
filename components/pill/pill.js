import React from 'react';
import classnames from 'classnames';
import LocalLink from '../local-link/local-link';
import styles from './pill.module.css';
import ExternalLink from '../external-link/external-link';

// Coloured pill. Renders a link when `href` is set, a toggle button when
// `onClick` is set, and a static tag otherwise. `size="large"` is the 44px
// skill/filter pill, the default is the smaller tag.
export default function Pill({ children, colour = 'var(--surface)', href, external, onClick, pressed, size, className }) {
    const classes = classnames(styles.pill, size && styles[size], pressed && styles.pressed, className);
    const interactive = classnames('pill', 'pop', classes);
    const style = { background: pressed ? undefined : colour };

    if (href && external) {
        return <ExternalLink href={href} className={interactive} style={style}>{children}</ExternalLink>;
    }

    if (href) {
        return (
            <LocalLink href={href}>
                <a className={interactive} style={style}>{children}</a>
            </LocalLink>
        );
    }

    if (onClick) {
        return (
            <button type="button" className={interactive} style={style} onClick={onClick} aria-pressed={pressed ? 'true' : 'false'}>
                {children}
            </button>
        );
    }

    return <span className={classes} style={style}>{children}</span>;
}
